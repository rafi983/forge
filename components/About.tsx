import React from 'react';

export default function About() {
  return (
    <section id="about" className="about section">
        <div className="container">
            <div className="section-header">
                <span className="section-tag">WHO WE ARE</span>
                <h2 className="section-title">More Than <span className="text-gradient">A Gym</span></h2>
                <p className="section-desc">At FORGE, we believe fitness is a lifestyle — not a chore. Our world-class facility is designed to push boundaries, break limits, and forge champions.</p>
            </div>
            <div className="about-grid">
                <div className="about-card" id="about-card-1">
                    <div className="about-icon">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6.5 6.5h11v11h-11z"/><path d="M3 3h18v18H3z"/><circle cx="12" cy="12" r="2"/></svg>
                    </div>
                    <h3>State-of-the-Art Facilities</h3>
                    <p>25,000 sq ft of premium equipment, Olympic lifting platforms, and recovery zones designed for peak performance.</p>
                </div>
                <div className="about-card" id="about-card-2">
                    <div className="about-icon">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
                    </div>
                    <h3>Expert Coaching</h3>
                    <p>Our certified trainers bring decades of combined experience in strength, conditioning, nutrition, and sports performance.</p>
                </div>
                <div className="about-card" id="about-card-3">
                    <div className="about-icon">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                    </div>
                    <h3>Proven Results</h3>
                    <p>Over 5,000 members have transformed their bodies and minds with our data-driven approach and personalized programs.</p>
                </div>
                <div className="about-card" id="about-card-4">
                    <div className="about-icon">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                    </div>
                    <h3>Community First</h3>
                    <p>Join a tribe of like-minded individuals who push each other to greatness. Fitness is better together.</p>
                </div>
            </div>
        </div>
    </section>
  );
}