import React from 'react';

export default function Trainers() {
  return (
    <section id="trainers" className="trainers section">
        <div className="container">
            <div className="section-header">
                <span className="section-tag">MEET THE TEAM</span>
                <h2 className="section-title">Elite <span className="text-gradient">Coaches</span></h2>
                <p className="section-desc">Our trainers aren't just certified — they're battle-tested athletes and coaches with a passion for transforming lives.</p>
            </div>
            <div className="trainers-grid">
                <div className="trainer-card" id="trainer-card-1">
                    <div className="trainer-img-wrapper">
                        <img src="images/trainer1.png" alt="Marcus Steel - Head Coach" className="trainer-img" />
                        <div className="trainer-overlay">
                            <div className="trainer-socials">
                                <a href="#" aria-label="Instagram">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5"/></svg>
                                </a>
                                <a href="#" aria-label="Twitter">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="trainer-info">
                        <h3>Marcus Steel</h3>
                        <span className="trainer-role">Head Coach • Strength & Conditioning</span>
                        <p>15+ years experience. Former pro athlete. NSCA-CSCS certified.</p>
                    </div>
                </div>
                <div className="trainer-card" id="trainer-card-2">
                    <div className="trainer-img-wrapper">
                        <img src="images/trainer2.png" alt="Sarah Chen - HIIT Specialist" className="trainer-img" />
                        <div className="trainer-overlay">
                            <div className="trainer-socials">
                                <a href="#" aria-label="Instagram">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5"/></svg>
                                </a>
                                <a href="#" aria-label="Twitter">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="trainer-info">
                        <h3>Sarah Chen</h3>
                        <span className="trainer-role">HIIT & Functional Training Lead</span>
                        <p>10+ years experience. ACE certified. Nutrition specialist.</p>
                    </div>
                </div>
                <div className="trainer-card" id="trainer-card-3">
                    <div className="trainer-img-wrapper">
                        <div className="trainer-img trainer-placeholder" style={{ background: "linear-gradient(135deg, #1a1520 0%, #2d1f3d 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></svg>
                        </div>
                        <div className="trainer-overlay">
                            <div className="trainer-socials">
                                <a href="#" aria-label="Instagram">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5"/></svg>
                                </a>
                                <a href="#" aria-label="Twitter">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="trainer-info">
                        <h3>Jake Rivera</h3>
                        <span className="trainer-role">Boxing & MMA Coach</span>
                        <p>12+ years experience. Former MMA fighter. CPT certified.</p>
                    </div>
                </div>
                <div className="trainer-card" id="trainer-card-4">
                    <div className="trainer-img-wrapper">
                        <div className="trainer-img trainer-placeholder" style={{ background: "linear-gradient(135deg, #151a20 0%, #1f2d3d 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></svg>
                        </div>
                        <div className="trainer-overlay">
                            <div className="trainer-socials">
                                <a href="#" aria-label="Instagram">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5"/></svg>
                                </a>
                                <a href="#" aria-label="Twitter">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="trainer-info">
                        <h3>Mia Thompson</h3>
                        <span className="trainer-role">Yoga & Wellness Coach</span>
                        <p>8+ years experience. RYT-500 certified. Mindfulness expert.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}