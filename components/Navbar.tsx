"use client";
import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);

      const sections = ['home', 'about', 'classes', 'trainers', 'pricing', 'testimonials', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const id of sections) {
        const section = document.getElementById(id);
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
      <div className="nav-container">
        <a href="#home" className="logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">FORGE</span>
        </a>
        <ul className={`nav-links ${mobileOpen ? 'open' : ''}`}>
          {['home', 'about', 'classes', 'trainers', 'pricing', 'testimonials', 'contact'].map(id => (
            <li key={id}>
              <a 
                href={`#${id}`} 
                className={`nav-link ${activeSection === id ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {id.charAt(0).toUpperCase() + id.slice(1) === 'testimonials' ? 'Reviews' : id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            </li>
          ))}
        </ul>
        <a href="#pricing" className="nav-cta">Join Now</a>
        <button 
          className={`hamburger ${mobileOpen ? 'active' : ''}`} 
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  );
}