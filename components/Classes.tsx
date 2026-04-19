import React from 'react';

export default function Classes() {
  return (
    <section id="classes" className="classes section">
        <div className="container">
            <div className="section-header">
                <span className="section-tag">OUR PROGRAMS</span>
                <h2 className="section-title">Train Your <span className="text-gradient">Way</span></h2>
                <p className="section-desc">From high-intensity interval training to mindful yoga, we offer diverse programs to match every goal and fitness level.</p>
            </div>
            <div className="classes-grid">
                <div className="class-card class-card-large" id="class-strength">
                    <div className="class-bg" style={{ background: "linear-gradient(135deg, #1a0a00 0%, #3d1500 100%)" }}></div>
                    <div className="class-content">
                        <span className="class-tag">MOST POPULAR</span>
                        <h3>Strength & Power</h3>
                        <p>Build raw strength with compound lifts, progressive overload, and periodized programs.</p>
                        <div className="class-meta">
                            <span>🕐 60 min</span>
                            <span>🔥 High Intensity</span>
                        </div>
                    </div>
                </div>
                <div className="class-card" id="class-hiit">
                    <div className="class-bg" style={{ background: "linear-gradient(135deg, #0a0a1a 0%, #0d1533 100%)" }}></div>
                    <div className="class-content">
                        <h3>HIIT Circuit</h3>
                        <p>Explosive cardio meets resistance training for maximum calorie burn.</p>
                        <div className="class-meta">
                            <span>🕐 45 min</span>
                            <span>🔥 Extreme</span>
                        </div>
                    </div>
                </div>
                <div className="class-card" id="class-boxing">
                    <div className="class-bg" style={{ background: "linear-gradient(135deg, #1a0000 0%, #330d0d 100%)" }}></div>
                    <div className="class-content">
                        <h3>Boxing & MMA</h3>
                        <p>Learn striking, self-defense, and get a killer full-body workout.</p>
                        <div className="class-meta">
                            <span>🕐 60 min</span>
                            <span>🔥 High</span>
                        </div>
                    </div>
                </div>
                <div className="class-card" id="class-yoga">
                    <div className="class-bg" style={{ background: "linear-gradient(135deg, #0a1a0d 0%, #0d3315 100%)" }}></div>
                    <div className="class-content">
                        <h3>Yoga & Mobility</h3>
                        <p>Restore flexibility, improve recovery, and find your balance.</p>
                        <div className="class-meta">
                            <span>🕐 50 min</span>
                            <span>🧘 Recovery</span>
                        </div>
                    </div>
                </div>
                <div className="class-card" id="class-crossfit">
                    <div className="class-bg" style={{ background: "linear-gradient(135deg, #1a1a00 0%, #33330d 100%)" }}></div>
                    <div className="class-content">
                        <h3>CrossFit WOD</h3>
                        <p>Constantly varied, functional movements at high intensity for all-round fitness.</p>
                        <div className="class-meta">
                            <span>🕐 50 min</span>
                            <span>🔥 Extreme</span>
                        </div>
                    </div>
                </div>
                <div className="class-card" id="class-spin">
                    <div className="class-bg" style={{ background: "linear-gradient(135deg, #0d0a1a 0%, #1a0d33 100%)" }}></div>
                    <div className="class-content">
                        <h3>Spin & Cardio</h3>
                        <p>Heart-pumping cycling sessions with beat-synced resistance intervals.</p>
                        <div className="class-meta">
                            <span>🕐 40 min</span>
                            <span>🔥 High</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}