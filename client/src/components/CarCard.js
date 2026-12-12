import React from 'react';
import { Link } from 'react-router-dom';
import { getImageUrl } from '../utils/imageHelper';
import './CarCard.css';

function CarCard({ car }) {
  return (
    <div className="car-card">
      <div className="car-image">
        <img 
          src={getImageUrl(car.images[0])} 
          alt={`${car.brand} ${car.model}`}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x300?text=Car+Image';
          }}
        />
      </div>
      <div className="car-info">
        <h3>{car.brand} {car.model}</h3>
        <p className="car-year">{car.year}</p>
        <p className="car-price">₦{car.price.toLocaleString()}</p>
        <div className="car-details">
          <span className="badge">{car.transmission}</span>
          <span className="badge">{car.fuelType}</span>
        </div>
        <Link to={`/car/${car._id}`} className="btn btn-primary view-btn">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default CarCard;
