"use client";
import React, { useEffect, useState, useRef } from 'react';

export default function Hero() {
  return (
    <section id="home" className="hero">
        <div className="hero-bg">
            <img src="images/hero.png" alt="Forge Gym Interior" className="hero-img" />
            <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
            <div className="hero-badge">🔥 #1 RATED FITNESS CLUB</div>
            <h1 className="hero-title">
                <span className="hero-line">FORGE YOUR</span>
                <span className="hero-line hero-accent">STRONGEST</span>
                <span className="hero-line">SELF</span>
            </h1>
            <p className="hero-subtitle">Premium training. Elite coaches. Unmatched results.<br />Your transformation starts here.</p>
            <div className="hero-actions">
                <a href="#pricing" className="btn btn-primary" id="hero-cta-start">
                    <span>Start Free Trial</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
                <a href="#about" className="btn btn-ghost" id="hero-cta-explore">
                    <span>Explore</span>
                </a>
            </div>
            <div className="hero-stats">
                <div className="stat">
                    <span className="stat-number" data-target="5000">0</span><span className="stat-plus">+</span>
                    <span className="stat-label">Members</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat">
                    <span className="stat-number" data-target="50">0</span><span className="stat-plus">+</span>
                    <span className="stat-label">Expert Trainers</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat">
                    <span className="stat-number" data-target="12">0</span>
                    <span className="stat-label">Years Strong</span>
                </div>
            </div>
        </div>
        <div className="scroll-indicator" id="scroll-indicator">
            <span>Scroll</span>
            <div className="scroll-line"></div>
        </div>
    </section>
  );
}