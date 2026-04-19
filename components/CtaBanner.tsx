import React from 'react';

export default function CtaBanner() {
  return (
    <section className="cta-banner">
        <div className="container">
            <div className="cta-content">
                <h2>Ready to Transform?</h2>
                <p>Join FORGE today and get your first week free. No commitment. No excuses.</p>
                <a href="#contact" className="btn btn-primary btn-large" id="cta-banner-btn">
                    <span>Claim Your Free Week</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
            </div>
        </div>
    </section>
  );
}