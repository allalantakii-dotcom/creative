'use client';

import { useEffect } from 'react';
import gsap from 'gsap';

export default function CTASection() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-content', {
        scrollTrigger: {
          trigger: '.cta-section',
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 50,
        opacity: 0,
        ease: 'power3.out'
      });

      gsap.from('.cta-button', {
        scrollTrigger: {
          trigger: '.cta-section',
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        },
        duration: 1,
        delay: 0.2,
        scale: 0.8,
        opacity: 0,
        ease: 'back.out'
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="cta-section"
      style={{
        padding: '160px 40px',
        textAlign: 'center',
        background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.2) 0%, rgba(15, 23, 42, 0.2) 100%)',
        borderTop: '1px solid rgba(100, 116, 139, 0.1)',
        borderBottom: '1px solid rgba(100, 116, 139, 0.1)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="cta-content" style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h2
          style={{
            fontSize: '56px',
            fontWeight: '300',
            marginBottom: '24px',
            color: '#cbd5e1',
            letterSpacing: '-1px'
          }}
        >
          Ready to Transform Your Vision
        </h2>
        <p
          style={{
            fontSize: '18px',
            color: '#94a3b8',
            marginBottom: '50px',
            lineHeight: '1.8',
            fontWeight: '300'
          }}
        >
          Let&apos;s create something extraordinary together. Our team of experts is ready to bring your ideas to life with cutting-edge technology and innovative design.
        </p>

        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            className="cta-button"
            style={{
              padding: '16px 48px',
              background: 'linear-gradient(135deg, #334155 0%, #1e293b 100%)',
              color: '#cbd5e1',
              border: '1px solid #475569',
              borderRadius: '2px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              letterSpacing: '1px',
              textTransform: 'uppercase'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#64748b';
              e.currentTarget.style.color = '#e2e8f0';
              e.currentTarget.style.background = 'linear-gradient(135deg, #475569 0%, #334155 100%)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#475569';
              e.currentTarget.style.color = '#cbd5e1';
              e.currentTarget.style.background = 'linear-gradient(135deg, #334155 0%, #1e293b 100%)';
            }}
          >
            Start a Project
          </button>
          <button
            className="cta-button"
            style={{
              padding: '16px 48px',
              background: 'transparent',
              color: '#cbd5e1',
              border: '1px solid #475569',
              borderRadius: '2px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              letterSpacing: '1px',
              textTransform: 'uppercase'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#64748b';
              e.currentTarget.style.color = '#e2e8f0';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#475569';
              e.currentTarget.style.color = '#cbd5e1';
            }}
          >
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
