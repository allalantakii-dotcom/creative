'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CinematicFooter() {
  useEffect(() => {
    // Animate footer content on scroll
    const ctx = gsap.context(() => {
      gsap.to('.footer-title', {
        scrollTrigger: {
          trigger: 'footer',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 0,
        opacity: 1
      });

      gsap.to('.footer-subtitle', {
        scrollTrigger: {
          trigger: 'footer',
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        },
        duration: 1,
        delay: 0.2,
        y: 0,
        opacity: 1
      });

      // Breathing animation for title
      gsap.to('.footer-title', {
        duration: 3,
        repeat: -1,
        yoyo: true,
        scale: 1.05,
        opacity: 0.9
      });

      // Marquee text animation
      const marqueeWidth = document.querySelector('.marquee-inner')?.scrollWidth || 0;
      gsap.to('.marquee-inner', {
        duration: 20,
        x: -marqueeWidth,
        repeat: -1,
        ease: 'none'
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer-section" style={{
      background: 'linear-gradient(180deg, rgba(15, 23, 42, 0) 0%, rgba(15, 23, 42, 0.8) 100%)',
      padding: '120px 40px',
      borderTop: '1px solid rgba(100, 116, 139, 0.3)',
      marginTop: '100px',
      overflow: 'hidden'
    }}>
      <div style={{maxWidth: '1200px', margin: '0 auto'}}>
        {/* Marquee Section */}
        <div style={{
          overflow: 'hidden',
          marginBottom: '60px',
          background: 'rgba(30, 41, 59, 0.4)',
          borderRadius: '16px',
          padding: '30px',
          border: '1px solid rgba(251, 191, 36, 0.2)'
        }}>
          <div className="marquee-outer" style={{overflow: 'hidden', width: '100%'}}>
            <div className="marquee-inner" style={{display: 'flex', whiteSpace: 'nowrap', gap: '40px'}}>
              <span style={{fontSize: '18px', color: '#fbbf24', fontWeight: '600'}}>
                ✨ Smooth Animated Scrolling ✨
              </span>
              <span style={{fontSize: '18px', color: '#fbbf24', fontWeight: '600'}}>
                🎬 Cinematic Effects 🎬
              </span>
              <span style={{fontSize: '18px', color: '#fbbf24', fontWeight: '600'}}>
                ⚡ Production Ready ⚡
              </span>
              <span style={{fontSize: '18px', color: '#fbbf24', fontWeight: '600'}}>
                ✨ Smooth Animated Scrolling ✨
              </span>
              <span style={{fontSize: '18px', color: '#fbbf24', fontWeight: '600'}}>
                🎬 Cinematic Effects 🎬
              </span>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div style={{textAlign: 'center'}}>
          <h2 className="footer-title" style={{
            fontSize: '56px',
            fontWeight: '900',
            marginBottom: '20px',
            background: 'linear-gradient(135deg, #fbbf24 0%, #fcd34d 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            opacity: 0,
            transform: 'translateY(30px)'
          }}>
            Cinematic Footer
          </h2>
          <p className="footer-subtitle" style={{
            fontSize: '18px',
            color: '#cbd5e1',
            marginBottom: '30px',
            lineHeight: '1.6',
            maxWidth: '600px',
            margin: '0 auto 30px',
            opacity: 0,
            transform: 'translateY(30px)'
          }}>
            Full GSAP-powered animations with ScrollTrigger effects create smooth, engaging interactions as you scroll through the page.
          </p>

          {/* CTA Buttons */}
          <div style={{display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '40px'}}>
            <button style={{
              padding: '16px 40px',
              background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 10px 30px rgba(79, 70, 229, 0.2)'
            }}
            onMouseEnter={(e) => {
              gsap.to(e.target, {duration: 0.3, y: -4, boxShadow: '0 20px 40px rgba(79, 70, 229, 0.4)'})
            }}
            onMouseLeave={(e) => {
              gsap.to(e.target, {duration: 0.3, y: 0, boxShadow: '0 10px 30px rgba(79, 70, 229, 0.2)'})
            }}>
              Get Started
            </button>
            <button style={{
              padding: '16px 40px',
              background: 'transparent',
              color: '#fbbf24',
              border: '2px solid #fbbf24',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              gsap.to(e.target, {duration: 0.3, background: 'rgba(251, 191, 36, 0.1)'})
            }}
            onMouseLeave={(e) => {
              gsap.to(e.target, {duration: 0.3, background: 'transparent'})
            }}>
              Learn More
            </button>
          </div>

          {/* Footer Bottom */}
          <div style={{
            marginTop: '60px',
            paddingTop: '40px',
            borderTop: '1px solid rgba(100, 116, 139, 0.3)',
            color: '#64748b',
            fontSize: '14px'
          }}>
            <p>Built with Next.js 14 • TypeScript • Tailwind CSS • GSAP</p>
            <p style={{marginTop: '10px'}}>© 2024 Your SaaS. All rights reserved.</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes breathe {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.9;
            transform: scale(1.05);
          }
        }

        .footer-title {
          animation: breathe 3s ease-in-out infinite;
        }
      `}</style>
    </footer>
  );
}
