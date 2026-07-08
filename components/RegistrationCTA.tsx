'use client';

import { useInView } from '@/hooks/useInView';
import { Zap, Shield, Clock, Users } from 'lucide-react';

const perks = [
  { icon: Zap, text: 'Live Sessions with Real Labs' },
  { icon: Shield, text: 'Enterprise-Grade Curriculum' },
  { icon: Clock, text: 'Lifetime Recording Access' },
  { icon: Users, text: 'Community of 1M+ Learners' },
];

export default function RegistrationCTA() {
  const { ref, inView } = useInView();

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="register" className="relative section-spacing overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full opacity-[0.06]"
          style={{ background: 'radial-gradient(ellipse, #E10600 0%, transparent 60%)', filter: 'blur(100px)' }} />
      </div>

      <div className="max-w-[900px] mx-auto px-5 sm:px-8 relative z-10" ref={ref as any}>
        <div style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(40px)',
          transition: 'opacity 0.9s ease, transform 0.9s ease',
          textAlign: 'center',
        }}>
          {/* Badge */}
          <div className="section-badge mb-10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E10600] animate-pulse" />
            <span>Registration Open</span>
          </div>

          {/* Headline */}
          <h2 className="heading-xl text-[clamp(2rem,5vw,4.5rem)] text-white mb-6">
            Ready to{' '}
            <span className="gradient-text-red">Master</span>
            <br />Enterprise AI?
          </h2>

          <p className="text-white/40 text-lg md:text-xl max-w-xl mx-auto mb-14 leading-relaxed font-inter">
            Join the live training that turns AI theory into enterprise production reality. Limited seats available.
          </p>

          {/* Perks */}
          <div className="flex flex-wrap justify-center gap-3 mb-14">
            {perks.map((perk, i) => {
              const Icon = perk.icon;
              return (
                <div key={perk.text}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/[0.02] border border-white/[0.06]"
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'translateY(0)' : 'translateY(16px)',
                    transition: `opacity 0.5s ease ${0.2 + i * 0.08}s, transform 0.5s ease ${0.2 + i * 0.08}s`,
                  }}
                >
                  <Icon className="w-3.5 h-3.5 text-[#E10600]" />
                  <span className="text-white/50 text-xs font-space">{perk.text}</span>
                </div>
              );
            })}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'scale(1)' : 'scale(0.95)',
              transition: 'opacity 0.6s ease 0.4s, transform 0.6s ease 0.4s',
            }}
          >
            <a
              href="https://rzp.io/rzp/openshift-ai1"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 sm:px-10 py-4 sm:py-5 rounded-xl text-white font-bold text-base sm:text-lg tracking-wide overflow-hidden transition-all duration-300 hover:scale-[1.02] font-sora w-full sm:w-auto inline-block text-center"
              style={{
                background: '#E10600',
                boxShadow: '0 0 0 1px rgba(225,6,0,0.4), 0 8px 32px rgba(225,6,0,0.3)',
              }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 0 1px rgba(225,6,0,0.6), 0 12px 48px rgba(225,6,0,0.4)')}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 0 0 1px rgba(225,6,0,0.4), 0 8px 32px rgba(225,6,0,0.3)')}
            >
              <span className="flex items-center justify-center gap-3">
                <Zap className="w-5 h-5" fill="white" />
                Enroll Now — Secure Your Seat
              </span>
            </a>

            <button
              onClick={() => handleScroll('#curriculum')}
              className="btn-secondary px-8 py-5 text-base font-space"
            >
              Browse Curriculum →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
