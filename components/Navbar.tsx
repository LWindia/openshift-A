'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Modules', href: '#modules' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Instructor', href: '#instructor' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateY(0)' : 'translateY(-100%)',
          background: scrolled ? 'rgba(5, 5, 5, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(1.2)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(1.2)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        }}
      >
        <div className="max-w-[1200px] mx-auto px-8 h-[72px] flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <img src="https://res.cloudinary.com/dj5qsxew9/image/upload/v1783331679/LW-white_kktfvb.png" alt="LinuxWorld" className="h-8 w-auto" />
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="px-4 py-2 text-[13px] font-medium text-white/50 hover:text-white rounded-lg hover:bg-white/[0.04] transition-all duration-200 font-space"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://rzp.io/rzp/openshift-ai1"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg bg-[#E10600] text-white text-[13px] font-semibold tracking-wide font-space transition-all duration-300 hover:shadow-[0_0_24px_rgba(225,6,0,0.4)] hover:bg-[#FF2520]"
            >
              Enroll Now
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-white/[0.05] transition-all"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className="fixed top-[72px] left-0 right-0 z-40 lg:hidden transition-all duration-300"
        style={{
          opacity: mobileOpen ? 1 : 0,
          transform: mobileOpen ? 'translateY(0)' : 'translateY(-12px)',
          pointerEvents: mobileOpen ? 'auto' : 'none',
          background: 'rgba(5, 5, 5, 0.97)',
          backdropFilter: 'blur(24px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div className="px-6 py-6 flex flex-col gap-1">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="text-white/60 hover:text-white text-[15px] font-medium py-3 text-left rounded-lg px-4 hover:bg-white/[0.03] transition-all font-space"
            >
              {link.label}
            </button>
          ))}
          <div className="mt-4 pt-4 border-t border-white/[0.06]">
            <a
              href="https://rzp.io/rzp/openshift-ai1"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full px-5 py-3.5 rounded-lg bg-[#E10600] text-white text-[14px] font-semibold tracking-wide font-space text-center"
            >
              Enroll Now
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
