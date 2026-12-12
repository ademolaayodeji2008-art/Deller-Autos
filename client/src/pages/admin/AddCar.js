import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../config/api';
import './AdminForms.css';

function AddCar() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    price: '',
    description: '',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: '',
    stock: 1
  });
  const [colors, setColors] = useState(['']);
  const [features, setFeatures] = useState(['']);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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

      Array.from(images).forEach(image => {
        data.append('images', image);
      });

      await api.post('/api/cars', data, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      navigate('/admin/dashboard');
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to add car');
    } finally {
      setLoading(false);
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

  return (
    <div className="admin-form container">
      <h1>Add New Car</h1>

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
              min="1900"
              max={new Date().getFullYear() + 1}
              value={formData.year}
              onChange={(e) => setFormData({...formData, year: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Price (₦) *</label>
            <input
              type="number"
              required
              min="0"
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
              placeholder="e.g., 15 MPG"
              value={formData.mileage}
              onChange={(e) => setFormData({...formData, mileage: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Stock *</label>
            <input
              type="number"
              required
              min="0"
              value={formData.stock}
              onChange={(e) => setFormData({...formData, stock: e.target.value})}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Available Colors *</label>
          {colors.map((color, index) => (
            <div key={index} className="array-input">
              <input
                type="text"
                value={color}
                onChange={(e) => updateColor(index, e.target.value)}
                placeholder="Enter color"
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
                placeholder="Enter feature"
              />
              {features.length > 1 && (
                <button type="button" onClick={() => removeFeature(index)} className="btn btn-danger">Remove</button>
              )}
            </div>
          ))}
          <button type="button" onClick={addFeature} className="btn btn-secondary">Add Feature</button>
        </div>

        <div className="form-group">
          <label>Car Images * (Max 5)</label>
          <input
            type="file"
            accept="image/*"
            multiple
            required
            onChange={(e) => setImages(e.target.files)}
          />
          <small>Upload up to 5 images (JPEG, PNG, WebP)</small>
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => navigate('/admin/dashboard')} className="btn btn-secondary">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="btn btn-success">
            {loading ? 'Adding...' : 'Add Car'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddCar;
