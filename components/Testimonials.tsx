"use client";
import React, { useState, useEffect } from 'react';

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <section id="testimonials" className="testimonials section">
        <div className="container">
            <div className="section-header">
                <span className="section-tag">TESTIMONIALS</span>
                <h2 className="section-title">Real <span className="text-gradient">Results</span></h2>
                <p className="section-desc">Don't take our word for it — hear from the people who've transformed their lives at FORGE.</p>
            </div>
            <div className="testimonials-slider" id="testimonials-slider">
                <div className="testimonial-track" id="testimonial-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                    <div className="testimonial-card">
                        <div className="testimonial-stars">★★★★★</div>
                        <p className="testimonial-text">"FORGE completely changed my relationship with fitness. The trainers are incredible, the community is supportive, and I've never felt stronger. Down 40lbs and counting!"</p>
                        <div className="testimonial-author">
                            <div className="author-avatar" style={{ background: "linear-gradient(135deg, #ff6b35, #f7931e)" }}>JM</div>
                            <div>
                                <strong>Jason Mitchell</strong>
                                <span>Member for 2 years</span>
                            </div>
                        </div>
                    </div>
                    <div className="testimonial-card">
                        <div className="testimonial-stars">★★★★★</div>
                        <p className="testimonial-text">"The HIIT classes are absolutely killer in the best way. Sarah is an amazing coach who pushes you just the right amount. Best gym I've ever been to, hands down."</p>
                        <div className="testimonial-author">
                            <div className="author-avatar" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>AL</div>
                            <div>
                                <strong>Amanda Lopez</strong>
                                <span>Member for 1 year</span>
                            </div>
                        </div>
                    </div>
                    <div className="testimonial-card">
                        <div className="testimonial-stars">★★★★★</div>
                        <p className="testimonial-text">"As a former pro athlete, I'm picky about gyms. FORGE is the real deal — top-tier equipment, knowledgeable staff, and that motivating atmosphere you can't find anywhere else."</p>
                        <div className="testimonial-author">
                            <div className="author-avatar" style={{ background: "linear-gradient(135deg, #10b981, #059669)" }}>DW</div>
                            <div>
                                <strong>Derek Williams</strong>
                                <span>Member for 3 years</span>
                            </div>
                        </div>
                    </div>
                    <div className="testimonial-card">
                        <div className="testimonial-stars">★★★★★</div>
                        <p className="testimonial-text">"I was intimidated to join a gym, but FORGE made me feel welcome from day one. The personalized workout plan helped me gain confidence and I've hit every goal I set."</p>
                        <div className="testimonial-author">
                            <div className="author-avatar" style={{ background: "linear-gradient(135deg, #f43f5e, #e11d48)" }}>KP</div>
                            <div>
                                <strong>Kayla Patel</strong>
                                <span>Member for 8 months</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="slider-controls">
                    <button className="slider-btn" onClick={() => setCurrentSlide(s => Math.max(0, s - 1))} id="slider-prev" aria-label="Previous testimonial">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                    </button>
                    <div className="slider-dots" id="slider-dots"></div>
                    <button className="slider-btn" onClick={() => setCurrentSlide(s => Math.min(1, s + 1))} id="slider-next" aria-label="Next testimonial">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </button>
                </div>
            </div>
        </div>
    </section>
  );
}