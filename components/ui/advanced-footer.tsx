'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AdvancedFooter() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate footer sections
      gsap.from('.footer-line', {
        scrollTrigger: {
          trigger: 'footer',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        duration: 1.2,
        scaleX: 0,
        opacity: 0,
        transformOrigin: 'left'
      });

      gsap.from('.footer-text', {
        scrollTrigger: {
          trigger: 'footer',
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 40,
        opacity: 0,
        stagger: 0.1
      });

      // Subtle floating animation
      gsap.to('.footer-content', {
        duration: 4,
        y: -10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <footer
      style={{
        background: 'linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.9) 100%)',
        padding: '160px 40px 80px',
        borderTop: '1px solid rgba(100, 116, 139, 0.15)',
        marginTop: '200px',
        overflow: 'hidden',
        position: 'relative',
        zIndex: 10
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="footer-content">
          {/* Decorative line */}
          <div
            className="footer-line"
            style={{
              height: '1px',
              background: 'linear-gradient(90deg, transparent 0%, #64748b 50%, transparent 100%)',
              marginBottom: '60px'
            }}
          />

          {/* Main content */}
          <div style={{ textAlign: 'center', marginBottom: '100px' }}>
            <h2
              className="footer-text"
              style={{
                fontSize: '48px',
                fontWeight: '300',
                letterSpacing: '2px',
                marginBottom: '24px',
                color: '#e2e8f0'
              }}
            >
              READY TO ELEVATE
            </h2>
            <p
              className="footer-text"
              style={{
                fontSize: '18px',
                color: '#94a3b8',
                letterSpacing: '1px',
                maxWidth: '600px',
                margin: '0 auto',
                lineHeight: '1.8',
                fontWeight: '300'
              }}
            >
              Experience cutting-edge web technology with advanced animations and precision engineering
            </p>
          </div>

          {/* Grid of info */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '40px',
              marginBottom: '80px'
            }}
          >
            {[
              { title: 'Performance', desc: 'Optimized rendering with WebGL' },
              { title: 'Innovation', desc: 'Advanced Three.js integration' },
              { title: 'Quality', desc: 'Production-grade code architecture' }
            ].map((item) => (
              <div
                key={item.title}
                className="footer-text"
                style={{
                  textAlign: 'center',
                  padding: '20px'
                }}
              >
                <h3 style={{ fontSize: '14px', letterSpacing: '2px', color: '#64748b', marginBottom: '12px', textTransform: 'uppercase' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '13px', color: '#475569', lineHeight: '1.6' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom line */}
          <div
            className="footer-line"
            style={{
              height: '1px',
              background: 'linear-gradient(90deg, transparent 0%, #64748b 50%, transparent 100%)'
            }}
          />

          {/* Footer meta */}
          <div
            className="footer-text"
            style={{
              paddingTop: '40px',
              textAlign: 'center',
              fontSize: '12px',
              color: '#475569',
              letterSpacing: '1px'
            }}
          >
            Creative Technology Platform
          </div>
        </div>
      </div>
    </footer>
  );
}
