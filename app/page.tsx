'use client';

import { useEffect, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import AdvancedWebGL from '@/components/ui/advanced-webgl';
import AdvancedFooter from '@/components/ui/advanced-footer';
import StatsSection from '@/components/ui/stats-section';
import ProcessSection from '@/components/ui/process-section';
import CTASection from '@/components/ui/cta-section';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero text animation
      gsap.from('.hero-title', {
        duration: 1.2,
        y: 100,
        opacity: 0,
        ease: 'power4.out'
      });

      gsap.from('.hero-subtitle', {
        duration: 1.2,
        delay: 0.2,
        y: 50,
        opacity: 0,
        ease: 'power4.out'
      });

      gsap.from('.hero-cta', {
        duration: 1,
        delay: 0.4,
        scale: 0.8,
        opacity: 0,
        ease: 'back.out'
      });

      // Feature card animations
      gsap.utils.toArray('.feature-card').forEach((card: any) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          },
          duration: 1,
          y: 60,
          opacity: 0,
          ease: 'power3.out'
        });
      });

      // Section heading animations
      gsap.utils.toArray('.section-heading').forEach((heading: any) => {
        gsap.from(heading, {
          scrollTrigger: {
            trigger: heading,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          },
          duration: 1,
          y: 40,
          opacity: 0,
          ease: 'power3.out'
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <AdvancedWebGL />

      <main
        style={{
          backgroundColor: '#000000',
          color: '#e2e8f0',
          minHeight: '100vh',
          position: 'relative',
          zIndex: 2
        }}
      >
        {/* Hero Section */}
        <header
          style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '40px',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div style={{ position: 'relative', zIndex: 5, maxWidth: '900px' }}>
            <h1
              className="hero-title"
              style={{
                fontSize: '76px',
                fontWeight: '300',
                marginBottom: '20px',
                letterSpacing: '-2px',
                background: 'linear-gradient(135deg, #64748b 0%, #cbd5e1 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Advanced Web Experience
            </h1>
            <p
              className="hero-subtitle"
              style={{
                fontSize: '20px',
                color: '#94a3b8',
                marginBottom: '50px',
                maxWidth: '700px',
                margin: '0 auto 50px auto',
                lineHeight: '1.8',
                letterSpacing: '0.5px',
                fontWeight: '300'
              }}
            >
              WebGL-powered 3D rendering. Real-time animations. Production-grade architecture. Welcome to the future of web technology.
            </p>

            <button
              className="hero-cta"
              style={{
                padding: '16px 48px',
                background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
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
                e.currentTarget.style.background = 'linear-gradient(135deg, #334155 0%, #1e293b 100%)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#475569';
                e.currentTarget.style.color = '#cbd5e1';
                e.currentTarget.style.background = 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)';
              }}
            >
              Explore Now
            </button>
          </div>
        </header>

        {/* Features Section */}
        <section
          style={{
            padding: '120px 40px',
            maxWidth: '1400px',
            margin: '0 auto'
          }}
        >
          <div style={{ marginBottom: '80px', textAlign: 'center' }}>
            <h2
              className="section-heading"
              style={{
                fontSize: '52px',
                fontWeight: '300',
                marginBottom: '24px',
                letterSpacing: '-1px',
                color: '#cbd5e1'
              }}
            >
              Technical Excellence
            </h2>
            <p
              style={{
                fontSize: '16px',
                color: '#94a3b8',
                maxWidth: '600px',
                margin: '0 auto',
                lineHeight: '1.8',
                fontWeight: '300'
              }}
            >
              Built with modern frameworks and cutting-edge rendering techniques
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: '40px'
            }}
          >
            {[
              {
                title: 'Advanced WebGL',
                description: 'Multi-layered 3D geometry with real-time particle systems and sophisticated lighting'
              },
              {
                title: 'Scroll Animations',
                description: 'Fluid scroll-triggered animations using GSAP ScrollTrigger for seamless interactions'
              },
              {
                title: 'Performance',
                description: 'Optimized rendering pipeline with canvas hardware acceleration and responsive scaling'
              },
              {
                title: 'Responsive Design',
                description: 'Adaptive layouts that scale elegantly across all devices and screen resolutions'
              },
              {
                title: 'Next.js Framework',
                description: 'Server-side rendering with modern React patterns and TypeScript type safety'
              },
              {
                title: 'Production Ready',
                description: 'Enterprise-grade code with proper error handling and Vercel deployment config'
              }
            ].map((feature) => (
              <div
                key={feature.title}
                className="feature-card"
                style={{
                  background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.4) 0%, rgba(15, 23, 42, 0.4) 100%)',
                  padding: '48px',
                  borderRadius: '2px',
                  border: '1px solid rgba(100, 116, 139, 0.2)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(100, 116, 139, 0.5)';
                  e.currentTarget.style.background =
                    'linear-gradient(135deg, rgba(30, 41, 59, 0.6) 0%, rgba(15, 23, 42, 0.6) 100%)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(100, 116, 139, 0.2)';
                  e.currentTarget.style.background =
                    'linear-gradient(135deg, rgba(30, 41, 59, 0.4) 0%, rgba(15, 23, 42, 0.4) 100%)';
                }}
              >
                <h3 style={{ fontSize: '20px', marginBottom: '16px', color: '#cbd5e1', fontWeight: '500', letterSpacing: '0.5px' }}>
                  {feature.title}
                </h3>
                <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: '1.8', fontWeight: '300' }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <StatsSection />

        {/* Process Section */}
        <ProcessSection />

        {/* Technology Stack */}
        <section
          style={{
            padding: '120px 40px',
            textAlign: 'center',
            maxWidth: '1400px',
            margin: '0 auto',
            marginBottom: '100px'
          }}
        >
          <h2
            className="section-heading"
            style={{
              fontSize: '52px',
              fontWeight: '300',
              marginBottom: '60px',
              color: '#cbd5e1',
              letterSpacing: '-1px'
            }}
          >
            Built With Premium Technologies
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '40px'
            }}
          >
            {[
              { name: 'Next.js', version: '14.2.5' },
              { name: 'React', version: '18.2.0' },
              { name: 'Three.js', version: '0.160.0' },
              { name: 'GSAP', version: '3.15.0' },
              { name: 'TypeScript', version: '5.3.3' },
              { name: 'WebGL', version: 'Modern' }
            ].map((tech) => (
              <div
                key={tech.name}
                className="feature-card"
                style={{
                  padding: '32px',
                  background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.3) 0%, rgba(15, 23, 42, 0.3) 100%)',
                  border: '1px solid rgba(100, 116, 139, 0.15)',
                  borderRadius: '2px',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(100, 116, 139, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(100, 116, 139, 0.15)';
                }}
              >
                <h3 style={{ fontSize: '18px', color: '#cbd5e1', marginBottom: '8px', fontWeight: '500' }}>
                  {tech.name}
                </h3>
                <p style={{ fontSize: '12px', color: '#94a3b8', letterSpacing: '0.5px' }}>
                  v{tech.version}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <CTASection />

        {/* Footer */}
        <AdvancedFooter />
      </main>
    </>
  );
}
