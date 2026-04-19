import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
        <div className="container">
            <div className="footer-grid">
                <div className="footer-brand">
                    <a href="#" className="logo">
                        <span className="logo-icon">⚡</span>
                        <span className="logo-text">FORGE</span>
                    </a>
                    <p>Premium fitness & training. Forging champions since 2014.</p>
                    <div className="social-links">
                        <a href="#" aria-label="Instagram" className="social-link">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5"/></svg>
                        </a>
                        <a href="#" aria-label="Twitter" className="social-link">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
                        </a>
                        <a href="#" aria-label="YouTube" className="social-link">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
                        </a>
                        <a href="#" aria-label="Facebook" className="social-link">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                        </a>
                    </div>
                </div>
                <div className="footer-links">
                    <h4>Quick Links</h4>
                    <a href="#about">About Us</a>
                    <a href="#classes">Classes</a>
                    <a href="#trainers">Trainers</a>
                    <a href="#pricing">Pricing</a>
                    <a href="#contact">Contact</a>
                </div>
                <div className="footer-links">
                    <h4>Programs</h4>
                    <a href="#classes">Strength Training</a>
                    <a href="#classes">HIIT Circuit</a>
                    <a href="#classes">Boxing & MMA</a>
                    <a href="#classes">Yoga & Mobility</a>
                    <a href="#classes">CrossFit</a>
                </div>
                <div className="footer-links">
                    <h4>Legal</h4>
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                    <a href="#">Cookie Policy</a>
                    <a href="#">Refund Policy</a>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2026 FORGE Fitness. All rights reserved.</p>
                <p>Designed with 💪 for champions.</p>
            </div>
        </div>
    </footer>
  );
}