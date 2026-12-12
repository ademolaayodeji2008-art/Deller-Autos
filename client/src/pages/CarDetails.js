import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../config/api';
import { getImageUrl } from '../utils/imageHelper';
import './CarDetails.css';

function CarDetails() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  
  // Order form state
  const [orderForm, setOrderForm] = useState({
    customerName: '',
    email: '',
    phone: '',
    selectedColor: '',
    notes: ''
  });
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderError, setOrderError] = useState('');

  // Review form state
  const [reviewForm, setReviewForm] = useState({
    customerName: '',
    email: '',
    rating: 5,
    comment: ''
  });
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetchCar();
    fetchReviews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchCar = async () => {
    try {
      const response = await api.get(`/api/cars/${id}`);
      setCar(response.data);
      setOrderForm(prev => ({ ...prev, selectedColor: response.data.colors[0] }));
    } catch (error) {
      console.error('Error fetching car:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await api.get(`/api/reviews/car/${id}`);
      setReviews(response.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    setOrderError('');
    setOrderSuccess(false);

    try {
      await api.post('/api/orders', {
        carId: id,
        ...orderForm
      });
      setOrderSuccess(true);
      setOrderForm({
        customerName: '',
        email: '',
        phone: '',
        selectedColor: car.colors[0],
        notes: ''
      });
    } catch (error) {
      setOrderError(error.response?.data?.message || 'Failed to place order');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await api.post('/api/reviews', {
        carId: id,
        ...reviewForm
      });
      setReviewSuccess(true);
      setReviewForm({
        customerName: '',
        email: '',
        rating: 5,
        comment: ''
      });
      setTimeout(() => setReviewSuccess(false), 5000);
    } catch (error) {
      console.error('Error submitting review:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!car) {
    return <div className="container"><p>Car not found</p></div>;
  }

  return (
    <div className="car-details">
      <div className="container">
        <div className="details-grid">
          {/* Car Images */}
          <div className="images-section">
            <div className="main-image">
              <img 
                src={getImageUrl(car.images[selectedImage])} 
                alt={`${car.brand} ${car.model}`}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/600x400?text=Car+Image';
                }}
              />
            </div>
            {car.images.length > 1 && (
              <div className="thumbnail-images">
                {car.images.map((img, index) => (
                  <img
                    key={index}
                    src={getImageUrl(img)}
                    alt={`Thumbnail ${index + 1}`}
                    className={selectedImage === index ? 'active' : ''}
                    onClick={() => setSelectedImage(index)}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/100x75?text=Image';
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Car Info */}
          <div className="info-section">
            <h1>{car.brand} {car.model}</h1>
            <p className="year">{car.year}</p>
            <p className="price">₦{car.price.toLocaleString()}</p>
            
            <div className="specs">
              <div className="spec-item">
                <strong>Transmission:</strong> {car.transmission}
              </div>
              <div className="spec-item">
                <strong>Fuel Type:</strong> {car.fuelType}
              </div>
              {car.mileage && (
                <div className="spec-item">
                  <strong>Mileage:</strong> {car.mileage}
                </div>
              )}
              <div className="spec-item">
                <strong>Stock:</strong> {car.stock} available
              </div>
            </div>

            <div className="description">
              <h3>Description</h3>
              <p>{car.description}</p>
            </div>

            {car.features && car.features.length > 0 && (
              <div className="features">
                <h3>Features</h3>
                <ul>
                  {car.features.map((feature, index) => (
                    <li key={index}>✓ {feature}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Order Form */}
        <div className="order-section card">
          <h2>Place Your Order</h2>
          {orderSuccess && (
            <div className="success-message">
              Order placed successfully! We'll contact you soon.
            </div>
          )}
          {orderError && (
            <div className="error-message">{orderError}</div>
          )}
          
          <form onSubmit={handleOrderSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Your Name *</label>
                <input
                  type="text"
                  required
                  value={orderForm.customerName}
                  onChange={(e) => setOrderForm({...orderForm, customerName: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  required
                  value={orderForm.email}
                  onChange={(e) => setOrderForm({...orderForm, email: e.target.value})}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={orderForm.phone}
                  onChange={(e) => setOrderForm({...orderForm, phone: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Select Color *</label>
                <select
                  required
                  value={orderForm.selectedColor}
                  onChange={(e) => setOrderForm({...orderForm, selectedColor: e.target.value})}
                >
                  {car.colors.map((color, index) => (
                    <option key={index} value={color}>{color}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Additional Notes</label>
              <textarea
                value={orderForm.notes}
                onChange={(e) => setOrderForm({...orderForm, notes: e.target.value})}
                placeholder="Any special requests or questions?"
              />
            </div>

            <button type="submit" className="btn btn-success btn-large">
              Place Order
            </button>
          </form>
        </div>

        {/* Reviews Section */}
        <div className="reviews-section">
          <h2>Customer Reviews</h2>
          
          {/* Review Form */}
          <div className="review-form card">
            <h3>Write a Review</h3>
            {reviewSuccess && (
              <div className="success-message">
                Review submitted! It will be visible after admin approval.
              </div>
            )}
            
            <form onSubmit={handleReviewSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name *</label>
                  <input
                    type="text"
                    required
                    value={reviewForm.customerName}
                    onChange={(e) => setReviewForm({...reviewForm, customerName: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    required
                    value={reviewForm.email}
                    onChange={(e) => setReviewForm({...reviewForm, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Rating *</label>
                <select
                  required
                  value={reviewForm.rating}
                  onChange={(e) => setReviewForm({...reviewForm, rating: Number(e.target.value)})}
                >
                  <option value={5}>5 Stars - Excellent</option>
                  <option value={4}>4 Stars - Good</option>
                  <option value={3}>3 Stars - Average</option>
                  <option value={2}>2 Stars - Poor</option>
                  <option value={1}>1 Star - Terrible</option>
                </select>
              </div>

              <div className="form-group">
                <label>Your Review *</label>
                <textarea
                  required
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({...reviewForm, comment: e.target.value})}
                  placeholder="Share your experience with this car..."
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Submit Review
              </button>
            </form>
          </div>

          {/* Display Reviews */}
          <div className="reviews-list">
            {reviews.length === 0 ? (
              <p>No reviews yet. Be the first to review!</p>
            ) : (
              reviews.map((review) => (
                <div key={review._id} className="review-item card">
                  <div className="review-header">
                    <div>
                      <strong>{review.customerName}</strong>
                      <div className="stars">
                        {'⭐'.repeat(review.rating)}
                      </div>
                    </div>
                    <span className="review-date">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="review-comment">{review.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CarDetails;
