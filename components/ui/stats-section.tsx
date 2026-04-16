'use client';

import { useEffect } from 'react';
import gsap from 'gsap';

export default function StatsSection() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const stats = document.querySelectorAll('.stat-number');
      
      gsap.from('.stats-section', {
        scrollTrigger: {
          trigger: '.stats-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        duration: 0.8,
        opacity: 0,
        y: 40
      });

      stats.forEach((stat, index) => {
        const finalValue = parseInt(stat.textContent || '0');
        gsap.from(stat, {
          scrollTrigger: {
            trigger: '.stats-section',
            start: 'top 60%',
            toggleActions: 'play none none reverse'
          },
          duration: 2,
          delay: index * 0.2,
          innerText: 0,
          snap: { innerText: 1 },
          ease: 'power2.out'
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="stats-section"
      style={{
        padding: '120px 40px',
        maxWidth: '1400px',
        margin: '0 auto',
        background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.1) 0%, rgba(15, 23, 42, 0.1) 100%)',
        borderRadius: '8px',
        border: '1px solid rgba(100, 116, 139, 0.1)',
        marginBottom: '100px'
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '60px', textAlign: 'center' }}>
        {[
          { label: 'Projects Delivered', value: '150' },
          { label: 'Years of Experience', value: '5' },
          { label: 'Global Clients', value: '80' },
          { label: 'Team Members', value: '25' }
        ].map((stat) => (
          <div key={stat.label}>
            <div
              className="stat-number"
              style={{
                fontSize: '56px',
                fontWeight: '300',
                color: '#cbd5e1',
                marginBottom: '16px',
                letterSpacing: '-1px'
              }}
            >
              {stat.value}
            </div>
            <p style={{ fontSize: '14px', color: '#94a3b8', letterSpacing: '1px', textTransform: 'uppercase' }}>
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
