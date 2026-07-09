'use client';

import { Youtube, Linkedin, Twitter, Github, Instagram } from 'lucide-react';

const footerLinks = {
  Training: [
    { label: 'Course Overview', href: '#about' },
    { label: 'Curriculum', href: '#curriculum' },
    { label: 'Modules', href: '#modules' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'Enroll Now', href: 'https://rzp.io/rzp/openshift-ai1' },
  ],
  Resources: [
    { label: 'OpenShift AI Docs', href: 'https://docs.redhat.com/en/documentation/red_hat_openshift_ai_cloud_service' },
    { label: 'Kubeflow Docs', href: 'https://www.kubeflow.org/docs/' },
    { label: 'Red Hat Learning', href: 'https://www.redhat.com/en/services/training-and-certification' },
    { label: 'Linux World', href: 'https://www.linkedin.com/company/linuxworld-informatics-pvt-ltd/' },
  ],
  Company: [
    { label: 'About Vimal Daga', href: '#instructor' },
    { label: 'Testimonials', href: '#' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: 'https://wa.me/919772201449' },
  ],
};

const socialLinks = [
  { icon: Youtube, color: '#FF0000', href: 'https://www.youtube.com/@linuxworldindia' },
  { icon: Linkedin, color: '#0A66C2', href: 'https://www.linkedin.com/in/vimaldaga/' },
  { icon: Twitter, color: '#1DA1F2', href: 'https://x.com/linuxworld' },
  { icon: Github, color: '#FFFFFF', href: 'https://github.com/linuxworld' },
  { icon: Instagram, color: '#E4405F', href: 'https://www.instagram.com/vimaldaga.india/' },
];

const techTags = ['OpenShift AI', 'Kubernetes', 'Kubeflow', 'MLOps', 'GenAI', 'LLM', 'RAG', 'TrustyAI', 'vLLM', 'OpenVINO', 'Python', 'Red Hat'];

export default function Footer() {
  const handleNav = (href: string) => {
    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (href.startsWith('mailto:')) {
      window.location.href = href;
    } else {
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <footer className="relative bg-[#030303] border-t border-white/[0.04] overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 sm:pt-20 pb-10 sm:pb-16">

        {/* Mobile: Logo + Social centered */}
        <div className="flex flex-col items-center text-center mb-10 sm:hidden">
          <img src="https://res.cloudinary.com/dj5qsxew9/image/upload/v1783331679/LW-white_kktfvb.png" alt="LinuxWorld" className="h-9 w-auto mb-5" />
          <p className="text-white/35 text-sm leading-relaxed max-w-[280px] mb-6 font-inter">
            World-class live training for enterprise AI by Mr Vimal Daga.
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map((social, i) => {
              const Icon = social.icon;
              return (
                <a key={i} href={social.href} target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center hover:border-white/[0.15] hover:scale-105 transition-all duration-300">
                  <Icon className="w-4 h-4" style={{ color: social.color }} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Mobile: Links in 2-column grid */}
        <div className="grid grid-cols-2 gap-8 mb-10 sm:hidden">
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section} className={section === 'Company' ? 'col-span-2' : ''}>
              <h4 className="text-white font-semibold text-[11px] mb-4 tracking-wider uppercase font-space">{section}</h4>
              <div className={`flex ${section === 'Company' ? 'flex-row flex-wrap gap-x-6 gap-y-2' : 'flex-col gap-2.5'}`}>
                {links.map((link) => (
                  <button key={link.label} onClick={() => handleNav(link.href)}
                    className="text-white/40 text-[13px] text-left transition-colors duration-200 font-inter">
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Layout */}
        <div className="hidden sm:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-6">
              <img src="https://res.cloudinary.com/dj5qsxew9/image/upload/v1783331679/LW-white_kktfvb.png" alt="LinuxWorld" className="h-8 w-auto" />
            </div>
            <p className="text-white/35 text-sm leading-relaxed max-w-xs mb-8 font-inter">
              World-class live training for enterprise AI — developed and delivered by Mr Vimal Daga, India's most followed tech mentor.
            </p>
            <div className="flex items-center gap-2.5">
              {socialLinks.map((social, i) => {
                const Icon = social.icon;
                return (
                  <a key={i} href={social.href} target="_blank" rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center hover:border-white/[0.15] hover:scale-105 transition-all duration-300">
                    <Icon className="w-3.5 h-3.5" style={{ color: social.color }} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-white font-semibold text-xs mb-5 tracking-wider uppercase font-space">{section}</h4>
              <div className="flex flex-col gap-3">
                {links.map((link) => (
                  <button key={link.label} onClick={() => handleNav(link.href)}
                    className="text-white/35 hover:text-white/70 text-sm text-left transition-colors duration-200 font-inter">
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech tags */}
        <div className="mt-10 sm:mt-16 pt-6 sm:pt-8 border-t border-white/[0.04]">
          <p className="text-white/15 text-[10px] mb-3 sm:mb-4 tracking-wider uppercase font-space">Technologies Covered</p>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {techTags.map((tag) => (
              <span key={tag} className="px-2.5 sm:px-3 py-1 rounded-md text-[10px] sm:text-[11px] text-white/20 border border-white/[0.04] bg-white/[0.01] font-space">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.04]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-5 sm:py-6 flex flex-col items-center sm:flex-row sm:justify-between gap-3 sm:gap-4">
          <p className="text-white/20 text-[11px] text-center sm:text-left font-inter">
            © 2024 Linux World Informatics Pvt. Ltd.
          </p>
          <div className="flex items-center gap-4 sm:gap-6 text-[11px] text-white/20 font-inter">
            <span className="hover:text-white/40 cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-white/40 cursor-pointer transition-colors">Terms</span>
            <a href="https://wa.me/919772201449" target="_blank" rel="noopener noreferrer" className="hover:text-white/40 cursor-pointer transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
