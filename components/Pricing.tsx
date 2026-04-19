"use client";
import React, { useState } from 'react';

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);
  
  return (
    <section id="pricing" className="pricing section">
        <div className="container">
            <div className="section-header">
                <span className="section-tag">MEMBERSHIP PLANS</span>
                <h2 className="section-title">Invest In <span className="text-gradient">Yourself</span></h2>
                <p className="section-desc">Flexible plans for every budget. No hidden fees. Cancel anytime.</p>
            </div>
            <div className="pricing-toggle" id="pricing-toggle">
                <span className={`toggle-label ${!isAnnual ? "active" : ""}`} data-period="monthly">Monthly</span>
                <button id="toggle-switch" onClick={() => setIsAnnual(!isAnnual)} className={`toggle-switch ${isAnnual ? "active" : ""}`} aria-label="Toggle pricing period">
                    <span className="toggle-knob"></span>
                </button>
                <span className={`toggle-label ${isAnnual ? "active" : ""}`} data-period="annual">Annual <span className="save-badge">Save 20%</span></span>
            </div>
            <div className="pricing-grid">
                <div className="price-card" id="price-starter">
                    <div className="price-header">
                        <h3>Starter</h3>
                        <p>Perfect for beginners</p>
                    </div>
                    <div className="price-amount">
                        <span className="currency">$</span>
                        <span className="amount" >{`${isAnnual ? "23" : "29"}`}</span>
                        <span className="period">/mo</span>
                    </div>
                    <ul className="price-features">
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>Full gym access</li>
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>2 group classes / week</li>
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>Locker room access</li>
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>Fitness assessment</li>
                        <li className="disabled"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>Personal training</li>
                        <li className="disabled"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>Nutrition plan</li>
                    </ul>
                    <a href="#contact" className="btn btn-outline" id="price-starter-cta">Get Started</a>
                </div>
                <div className="price-card price-card-featured" id="price-pro">
                    <div className="featured-badge">MOST POPULAR</div>
                    <div className="price-header">
                        <h3>Pro</h3>
                        <p>For serious athletes</p>
                    </div>
                    <div className="price-amount">
                        <span className="currency">$</span>
                        <span className="amount" >{`${isAnnual ? "47" : "59"}`}</span>
                        <span className="period">/mo</span>
                    </div>
                    <ul className="price-features">
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>Unlimited gym access</li>
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>All group classes</li>
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>Sauna & recovery</li>
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>2 PT sessions / month</li>
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>Custom workout plan</li>
                        <li className="disabled"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>Nutrition coaching</li>
                    </ul>
                    <a href="#contact" className="btn btn-primary" id="price-pro-cta">Get Started</a>
                </div>
                <div className="price-card" id="price-elite">
                    <div className="price-header">
                        <h3>Elite</h3>
                        <p>The ultimate experience</p>
                    </div>
                    <div className="price-amount">
                        <span className="currency">$</span>
                        <span className="amount" >{`${isAnnual ? "79" : "99"}`}</span>
                        <span className="period">/mo</span>
                    </div>
                    <ul className="price-features">
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>24/7 VIP access</li>
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>Unlimited everything</li>
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>Weekly PT sessions</li>
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>Nutrition coaching</li>
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>Recovery & physio</li>
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>Guest passes (2/mo)</li>
                    </ul>
                    <a href="#contact" className="btn btn-outline" id="price-elite-cta">Get Started</a>
                </div>
            </div>
        </div>
    </section>
  );
}