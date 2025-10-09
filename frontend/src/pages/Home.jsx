import React from 'react';
import { Link } from 'react-router-dom';
import '../Style/Home.css'; // Optional: for styling

const Home = () => {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <img src="/images/logo.png" alt="GymBeyondMuscles Logo" className="hero-logo" />
          <h1>Beyond Strength. Beyond Limits. Beyond Muscles.</h1>
          <div className="hero-buttons">
            <Link to="/meals" className="btn">Explore Meals</Link>
            <Link to="/profile" className="btn">Start Your Journey</Link>
            <a href="https://instagram.com/gymbeyondmuscles" target="_blank" rel="noopener noreferrer" className="btn">Follow Us</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <h2>What Is GymBeyondMuscles?</h2>
        <p>
          GymBeyondMuscles is more than fitness—it's a movement. We blend science, motivation, and personalized nutrition to help you thrive physically and mentally.
        </p>
        {/* Optional: Timeline or infographic */}
      </section>

      {/* Featured Meals */}
      <section className="featured-meals">
        <h2>Featured Diet Meals</h2>
        <div className="meal-cards">
          {/* Replace with dynamic meal cards */}
          <div className="meal-card">High Protein Meal</div>
          <div className="meal-card">Low Carb Meal</div>
          <div className="meal-card">Vegan Delight</div>
        </div>
        <Link to="/meals" className="btn">View All Meals</Link>
      </section>

      {/* Motivation Section */}
      <section className="motivation">
        <h2>Motivational Spotlight</h2>
        <div className="quotes-carousel">
          <blockquote>"Discipline beats motivation."</blockquote>
          <blockquote>"Train your mind like your muscles."</blockquote>
          {/* Add Reels or bilingual captions */}
        </div>
      </section>

      {/* Onboarding Steps */}
      <section className="onboarding">
        <h2>Your Journey Starts Here</h2>
        <div className="steps">
          <div className="step">1. Choose Goal</div>
          <div className="step">2. Book Consultation</div>
          <div className="step">3. Get Personalized Plan</div>
        </div>
        <Link to="/onboarding" className="btn">Book Now</Link>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>Transformations</h2>
        <div className="testimonial-cards">
          <div className="testimonial">"Lost 10kg in 3 months!"</div>
          <div className="testimonial">"Gained lean muscle and confidence."</div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-links">
          <Link to="/meals">Meals</Link>
          <Link to="/profile">Profile</Link>
        </div>
        <div className="contact">

        <p>Follow us: <a href="https://instagram.com/gymbeyondmuscles" target="_blank">Instagram</a></p>
        <p>contact : +91-9301386086</p>
        <p>Emial : gymbeyondmuscles@gmail.com</p>
        <p className="motto">Empowering You Beyond Muscles</p>
        </div>
      </footer>

    </div>
  );
};

export default Home;
