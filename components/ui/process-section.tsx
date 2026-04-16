'use client';

import { useEffect } from 'react';
import gsap from 'gsap';

export default function ProcessSection() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.process-step', {
        scrollTrigger: {
          trigger: '.process-container',
          start: 'top 70%',
          toggleActions: 'play none none reverse',
          stagger: 0.2
        },
        duration: 1,
        y: 60,
        opacity: 0,
        ease: 'power3.out'
      });

      gsap.from('.process-line', {
        scrollTrigger: {
          trigger: '.process-container',
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        },
        duration: 1.2,
        scaleX: 0,
        opacity: 0,
        transformOrigin: 'left',
        delay: 0.3
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      style={{
        padding: '120px 40px',
        maxWidth: '1400px',
        margin: '0 auto',
        marginBottom: '100px'
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h2 style={{ fontSize: '52px', fontWeight: '300', marginBottom: '24px', color: '#cbd5e1', letterSpacing: '-1px' }}>
          Our Process
        </h2>
        <p style={{ fontSize: '16px', color: '#94a3b8', maxWidth: '600px', margin: '0 auto', lineHeight: '1.8' }}>
          A refined workflow designed to deliver exceptional results
        </p>
      </div>

      <div
        className="process-container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '40px',
          position: 'relative'
        }}
      >
        {[
          { step: '01', title: 'Research', desc: 'Deep analysis of requirements and market insights' },
          { step: '02', title: 'Strategy', desc: 'Comprehensive planning and technical architecture' },
          { step: '03', title: 'Development', desc: 'Precision engineering with cutting-edge technologies' },
          { step: '04', title: 'Optimization', desc: 'Performance tuning and quality assurance' }
        ].map((item) => (
          <div
            key={item.step}
            className="process-step"
            style={{
              background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.3) 0%, rgba(15, 23, 42, 0.3) 100%)',
              padding: '40px',
              borderRadius: '4px',
              border: '1px solid rgba(100, 116, 139, 0.15)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(100, 116, 139, 0.4)';
              e.currentTarget.style.background = 'linear-gradient(135deg, rgba(30, 41, 59, 0.5) 0%, rgba(15, 23, 42, 0.5) 100%)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(100, 116, 139, 0.15)';
              e.currentTarget.style.background = 'linear-gradient(135deg, rgba(30, 41, 59, 0.3) 0%, rgba(15, 23, 42, 0.3) 100%)';
            }}
          >
            <div style={{ fontSize: '32px', color: '#475569', marginBottom: '16px', fontWeight: '300', letterSpacing: '-1px' }}>
              {item.step}
            </div>
            <h3 style={{ fontSize: '18px', marginBottom: '12px', color: '#cbd5e1', fontWeight: '500' }}>
              {item.title}
            </h3>
            <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: '1.6', fontWeight: '300' }}>
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      <div
        className="process-line"
        style={{
          position: 'absolute',
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, #334155 50%, transparent 100%)',
          bottom: '50%',
          left: 0,
          right: 0,
          pointerEvents: 'none'
        }}
      />
    </section>
  );
}
