import React, { useState, useEffect } from 'react';
import api from '../../config/api';
import './AdminTables.css';

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await api.get('/api/reviews/admin/all', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setReviews(response.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const approveReview = async (reviewId) => {
    try {
      const token = localStorage.getItem('adminToken');
      await api.patch(`/api/reviews/${reviewId}/approve`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchReviews();
    } catch (error) {
      console.error('Error approving review:', error);
    }
  };

  const deleteReview = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        const token = localStorage.getItem('adminToken');
        await api.delete(`/api/reviews/${reviewId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchReviews();
      } catch (error) {
        console.error('Error deleting review:', error);
      }
    }
  };

  if (loading) return <div className="loading">Loading reviews...</div>;

  return (
    <div className="admin-tables container">
      <h1>Customer Reviews</h1>

      {reviews.length === 0 ? (
        <p className="no-data">No reviews yet</p>
      ) : (
        <div className="reviews-grid">
          {reviews.map(review => (
            <div key={review._id} className="review-card card">
              <div className="review-header">
                <div>
                  <strong>{review.customerName}</strong>
                  <div className="stars">
                    {'⭐'.repeat(review.rating)}
                  </div>
                </div>
                <span className={`review-status ${review.isApproved ? 'approved' : 'pending'}`}>
                  {review.isApproved ? 'Approved' : 'Pending'}
                </span>
              </div>
              
              <p className="review-car">
                {review.car?.brand} {review.car?.model} ({review.car?.year})
              </p>
              
              <p className="review-comment">{review.comment}</p>
              
              <div className="review-meta">
                <span>{review.email}</span>
                <span>{new Date(review.createdAt).toLocaleDateString()}</span>
              </div>

              <div className="review-actions">
                {!review.isApproved && (
                  <button 
                    className="btn btn-success btn-sm"
                    onClick={() => approveReview(review._id)}
                  >
                    Approve
                  </button>
                )}
                <button 
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteReview(review._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Reviews;
