import React, { useState, useEffect } from 'react';
import api from '../config/api';
import CarCard from '../components/CarCard';
import './Home.css';

function Home() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await api.get('/api/cars');
      // Ensure we always set an array
      setCars(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error('Error fetching cars:', error);
      // Set empty array on error
      setCars([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading cars...</div>;
  }

  return (
    <div className="home">
      {/* Hero Section with 3D Car */}
      <div className="hero">
        <div className="hero-content">
          <h1 data-aos="fade-up">Drive Your Dreams</h1>
          <p data-aos="fade-up" data-aos-delay="200">
            Experience luxury, performance, and innovation
          </p>
          <a href="#cars" className="hero-cta" data-aos="fade-up" data-aos-delay="400">
            Explore Collection
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
        
        {/* 3D Car Container with Video */}
        <div className="hero-car-container">
          <div className="hero-car">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="hero-video"
            >
              <source src="/AMG video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
          <span>Scroll</span>
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Deller Autos</h2>
          <p className="section-subtitle">Premium quality vehicles with exceptional service</p>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="40" height="40">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3>Certified Quality</h3>
              <p>Every vehicle undergoes rigorous inspection to ensure top quality and reliability</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="40" height="40">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3>Best Prices</h3>
              <p>Competitive pricing with flexible payment options tailored to your budget</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="40" height="40">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3>Quick Delivery</h3>
              <p>Fast processing and delivery to get you on the road as soon as possible</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="40" height="40">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3>24/7 Support</h3>
              <p>Round-the-clock customer service to assist you with any questions or concerns</p>
            </div>
          </div>
        </div>
      </div>

      {/* Cars Section */}
      <div className="cars-section" id="cars">
        <div className="container">
          <h2 className="section-title">Our Premium Collection</h2>
          <p className="section-subtitle">Handpicked vehicles for the most discerning drivers</p>
          {/* Force rebuild for env vars */}
          
          {!cars || cars.length === 0 ? (
            <p className="no-cars">No cars available at the moment. Check back soon!</p>
          ) : (
            <div className="cars-grid">
              {cars.map(car => (
                <CarCard key={car._id} car={car} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
