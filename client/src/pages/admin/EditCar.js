import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../config/api';
import './AdminForms.css';

function EditCar() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: '',
    price: '',
    description: '',
    transmission: '',
    fuelType: '',
    mileage: '',
    stock: '',
    isAvailable: true
  });
  const [colors, setColors] = useState([]);
  const [features, setFeatures] = useState([]);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchCar = async () => {
    try {
      const response = await api.get(`/api/cars/${id}`);
      const car = response.data;
      setFormData({
        brand: car.brand,
        model: car.model,
        year: car.year,
        price: car.price,
        description: car.description,
        transmission: car.transmission,
        fuelType: car.fuelType,
        mileage: car.mileage || '',
        stock: car.stock,
        isAvailable: car.isAvailable
      });
      setColors(car.colors);
      setFeatures(car.features || []);
    } catch (error) {
      setError('Failed to load car data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('adminToken');
      const data = new FormData();

      Object.keys(formData).forEach(key => {
        data.append(key, formData[key]);
      });

      data.append('colors', JSON.stringify(colors.filter(c => c.trim())));
      data.append('features', JSON.stringify(features.filter(f => f.trim())));

      if (images.length > 0) {
        Array.from(images).forEach(image => {
          data.append('images', image);
        });
      }

      await api.put(`/api/cars/${id}`, data, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      navigate('/admin/dashboard');
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update car');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this car?')) {
      try {
        const token = localStorage.getItem('adminToken');
        await api.delete(`/api/cars/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        navigate('/admin/dashboard');
      } catch (error) {
        setError('Failed to delete car');
      }
    }
  };

  const addColor = () => setColors([...colors, '']);
  const updateColor = (index, value) => {
    const newColors = [...colors];
    newColors[index] = value;
    setColors(newColors);
  };
  const removeColor = (index) => setColors(colors.filter((_, i) => i !== index));

  const addFeature = () => setFeatures([...features, '']);
  const updateFeature = (index, value) => {
    const newFeatures = [...features];
    newFeatures[index] = value;
    setFeatures(newFeatures);
  };
  const removeFeature = (index) => setFeatures(features.filter((_, i) => i !== index));

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="admin-form container">
      <h1>Edit Car</h1>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="card">
        <div className="form-row">
          <div className="form-group">
            <label>Brand *</label>
            <input
              type="text"
              required
              value={formData.brand}
              onChange={(e) => setFormData({...formData, brand: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Model *</label>
            <input
              type="text"
              required
              value={formData.model}
              onChange={(e) => setFormData({...formData, model: e.target.value})}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Year *</label>
            <input
              type="number"
              required
              value={formData.year}
              onChange={(e) => setFormData({...formData, year: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Price (₦) *</label>
            <input
              type="number"
              required
              value={formData.price}
              onChange={(e) => setFormData({...formData, price: e.target.value})}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Description *</label>
          <textarea
            required
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Transmission *</label>
            <select
              value={formData.transmission}
              onChange={(e) => setFormData({...formData, transmission: e.target.value})}
            >
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
            </select>
          </div>
          <div className="form-group">
            <label>Fuel Type *</label>
            <select
              value={formData.fuelType}
              onChange={(e) => setFormData({...formData, fuelType: e.target.value})}
            >
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="Electric">Electric</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Mileage</label>
            <input
              type="text"
              value={formData.mileage}
              onChange={(e) => setFormData({...formData, mileage: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Stock *</label>
            <input
              type="number"
              required
              value={formData.stock}
              onChange={(e) => setFormData({...formData, stock: e.target.value})}
            />
          </div>
        </div>

        <div className="form-group">
          <label>
            <input
              type="checkbox"
              checked={formData.isAvailable}
              onChange={(e) => setFormData({...formData, isAvailable: e.target.checked})}
            />
            {' '}Available for purchase
          </label>
        </div>

        <div className="form-group">
          <label>Available Colors *</label>
          {colors.map((color, index) => (
            <div key={index} className="array-input">
              <input
                type="text"
                value={color}
                onChange={(e) => updateColor(index, e.target.value)}
              />
              {colors.length > 1 && (
                <button type="button" onClick={() => removeColor(index)} className="btn btn-danger">Remove</button>
              )}
            </div>
          ))}
          <button type="button" onClick={addColor} className="btn btn-secondary">Add Color</button>
        </div>

        <div className="form-group">
          <label>Features</label>
          {features.map((feature, index) => (
            <div key={index} className="array-input">
              <input
                type="text"
                value={feature}
                onChange={(e) => updateFeature(index, e.target.value)}
              />
              {features.length > 1 && (
                <button type="button" onClick={() => removeFeature(index)} className="btn btn-danger">Remove</button>
              )}
            </div>
          ))}
          <button type="button" onClick={addFeature} className="btn btn-secondary">Add Feature</button>
        </div>

        <div className="form-group">
          <label>Update Images (Optional)</label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => setImages(e.target.files)}
          />
          <small>Leave empty to keep existing images</small>
        </div>

        <div className="form-actions">
          <button type="button" onClick={handleDelete} className="btn btn-danger">
            Delete Car
          </button>
          <button type="button" onClick={() => navigate('/admin/dashboard')} className="btn btn-secondary">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="btn btn-success">
            {loading ? 'Updating...' : 'Update Car'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditCar;
