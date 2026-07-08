'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, ArrowRight } from 'lucide-react';

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://res.cloudinary.com/dj5qsxew9/image/upload/v1783510135/Openshift-AI-2_euvlvp.jpg"
          alt=""
          className="w-full h-full object-cover lg:object-contain"
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-[#050505]/30 hidden lg:block" />
        {/* Gradient overlay from left for text contrast - desktop */}
        <div className="absolute inset-0 hidden lg:block" style={{ background: 'linear-gradient(to right, rgba(5,5,5,0.8) 0%, rgba(5,5,5,0.35) 50%, rgba(5,5,5,0.05) 100%)' }} />
        {/* Mobile overlay - strong dark with gradient to show image at bottom */}
        <div className="absolute inset-0 lg:hidden" style={{ background: 'linear-gradient(to bottom, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.85) 60%, rgba(5,5,5,0.4) 100%)' }} />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32" style={{ background: 'linear-gradient(to bottom, transparent, #050505)' }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-8 pt-24 sm:pt-28 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center min-h-[calc(100vh-120px)] lg:min-h-[calc(100vh-160px)]">

          {/* Left Content - 70% */}
          <div className="lg:col-span-7 xl:col-span-8">
            {/* Badge */}
            <div style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s',
            }}>
              <div className="section-badge mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E10600] animate-pulse" />
                <span>New Live Training by Mr Vimal Daga</span>
              </div>
            </div>

            {/* Headline */}
            <div style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s',
            }}>
              <h1 className="heading-xl text-white mb-6">
                <span className="block text-[2rem] sm:text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.1]">Developing &</span>
                <span className="block text-[2rem] sm:text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.1]">
                  Deploying{' '}
                  <span className="gradient-text-red">AI/ML</span>
                </span>
                <span className="block text-[1.4rem] sm:text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.2] text-white/60 mt-2">
                  Applications on{' '}
                  <span className="text-white">OpenShift AI</span>
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <div style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.7s ease 0.7s, transform 0.7s ease 0.7s',
            }}>
              <p className="text-lg text-white/45 max-w-lg leading-relaxed mb-3 font-inter">
                Master Enterprise AI, MLOps & GenAI on Red Hat OpenShift AI.
              </p>
              <p className="text-[15px] text-white/30 max-w-md font-inter leading-relaxed">
                Train, test, deploy, and monitor both predictive and generative AI models at enterprise scale.
              </p>
            </div>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3 sm:gap-4 mt-8 sm:mt-10"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.7s ease 1s, transform 0.7s ease 1s',
              }}
            >
              <a
                href="https://rzp.io/rzp/openshift-ai1"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group"
              >
                Enroll Now
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <button
                onClick={() => handleScroll('#curriculum')}
                className="btn-secondary group"
              >
                <Play className="w-4 h-4 text-[#E10600]" fill="#E10600" />
                View Curriculum
              </button>
            </div>

            {/* Stats */}
            <div
              className="grid grid-cols-2 sm:flex sm:flex-wrap gap-6 sm:gap-8 mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-white/[0.06]"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.7s ease 1.3s, transform 0.7s ease 1.3s',
              }}
            >
              {[
                { value: '9+', label: 'Core Modules' },
                { value: 'Live', label: 'Training Sessions' },
                { value: '100%', label: 'Hands-on Labs' },
                { value: 'Enterprise', label: 'Grade Content' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-xl md:text-2xl font-bold font-sora gradient-text-red">{stat.value}</span>
                  <span className="text-[10px] text-white/30 tracking-[0.15em] uppercase mt-1 font-space">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - 30% (background image visible here) */}
          <div
            className="hidden lg:block lg:col-span-5 xl:col-span-4"
            style={{
              opacity: mounted ? 1 : 0,
              transition: 'opacity 1s ease 0.8s',
            }}
          >
            {/* Empty - the background image shows through on this side */}
          </div>

        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #050505)' }} />
    </section>  );
}
