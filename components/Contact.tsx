import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="contact section">
        <div className="container">
            <div className="section-header">
                <span className="section-tag">GET IN TOUCH</span>
                <h2 className="section-title">Start Your <span className="text-gradient">Journey</span></h2>
                <p className="section-desc">Ready to make a change? Drop us a message or visit us. We'll get back to you within 24 hours.</p>
            </div>
            <div className="contact-grid">
                <form className="contact-form" id="contact-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="contact-name">Full Name</label>
                            <input type="text" id="contact-name" name="name" placeholder="John Doe" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="contact-email">Email Address</label>
                            <input type="email" id="contact-email" name="email" placeholder="john@example.com" required />
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="contact-phone">Phone Number</label>
                        <input type="tel" id="contact-phone" name="phone" placeholder="+1 (555) 000-0000" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="contact-interest">I'm Interested In</label>
                        <select id="contact-interest" name="interest">
                            <option value="">Select a program...</option>
                            <option value="general">General Membership</option>
                            <option value="pt">Personal Training</option>
                            <option value="hiit">HIIT Classes</option>
                            <option value="boxing">Boxing & MMA</option>
                            <option value="yoga">Yoga & Wellness</option>
                            <option value="crossfit">CrossFit</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="contact-message">Message</label>
                        <textarea id="contact-message" name="message" rows={4} placeholder="Tell us about your fitness goals..."></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary btn-full" id="contact-submit">
                        <span>Send Message</span>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                    </button>
                    <div className="form-success" id="form-success">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                        <span>Message sent successfully! We'll be in touch soon.</span>
                    </div>
                </form>
                <div className="contact-info">
                    <div className="info-card" id="info-location">
                        <div className="info-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                        </div>
                        <div>
                            <h4>Visit Us</h4>
                            <p>123 Iron Street<br />Downtown Fitness District<br />New York, NY 10001</p>
                        </div>
                    </div>
                    <div className="info-card" id="info-hours">
                        <div className="info-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                        </div>
                        <div>
                            <h4>Hours</h4>
                            <p>Mon–Fri: 5:00 AM – 11:00 PM<br />Sat–Sun: 7:00 AM – 9:00 PM<br />Elite: 24/7 Access</p>
                        </div>
                    </div>
                    <div className="info-card" id="info-contact">
                        <div className="info-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                        </div>
                        <div>
                            <h4>Contact</h4>
                            <p>+1 (555) 234-5678<br />info@forgefit.com</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}