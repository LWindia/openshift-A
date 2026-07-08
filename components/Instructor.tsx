'use client';

import { useInView } from '@/hooks/useInView';
import { Award, Youtube, Linkedin, BookOpen, Users, Star, Instagram } from 'lucide-react';

const achievements = [
  { icon: Users, label: '1M+', desc: 'Students Worldwide' },
  { icon: BookOpen, label: '200+', desc: 'Courses & Trainings' },
  { icon: Star, label: '22+', desc: 'Years Experience' },
  { icon: Award, label: 'Red Hat', desc: 'Certified Expert' },
];

const socialLinks = [
  { icon: Youtube, color: '#FF0000', href: 'https://www.youtube.com/@linuxworldindia' },
  { icon: Linkedin, color: '#0A66C2', href: 'https://www.linkedin.com/in/vimaldaga/' },
  { icon: Instagram, color: '#E4405F', href: 'https://www.instagram.com/vimaldaga.india/' },
];

export default function Instructor() {
  const { ref, inView } = useInView();

  return (
    <section id="instructor" className="relative section-spacing overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, #E10600 0%, transparent 60%)', filter: 'blur(100px)' }} />
      </div>

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8" ref={ref as any}>
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12" style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}>
          <div className="section-badge mb-8">
            <span>Your Instructor</span>
          </div>
          <h2 className="heading-lg text-[clamp(2rem,4vw,3.5rem)] text-white">
            Learn From the{' '}
            <span className="gradient-text-red">Best</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Profile */}
          <div style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateX(0)' : 'translateX(-40px)',
            transition: 'opacity 0.9s ease 0.1s, transform 0.9s ease 0.1s',
          }}>
            {/* Avatar */}
            <div className="relative mb-10 flex justify-center lg:justify-start">
              <div className="relative w-56 h-56">
                <div className="absolute inset-0 rounded-full border border-[#E10600]/15 animate-spin-slow" />
                <div className="absolute inset-3 rounded-full border border-[#E10600]/10 animate-spin-reverse" />
                <div className="absolute inset-6 rounded-full overflow-hidden border border-[#E10600]/25"
                  style={{ boxShadow: '0 0 40px rgba(225,6,0,0.15)' }}>
                  <img
                    src="https://res.cloudinary.com/dj5qsxew9/image/upload/v1783501324/fxgfd_njcx32.png"
                    alt="Mr Vimal Daga"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="absolute bottom-6 right-6 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#050505]" />
              </div>
            </div>

            {/* Name & title */}
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold text-white mb-2 font-sora">Mr Vimal Daga</h3>
              <p className="text-[#E10600] font-medium mb-5 text-sm tracking-wide font-space">
                World Record Holder • Tech Entrepreneur • AI Expert
              </p>
              <p className="text-white/40 leading-relaxed text-sm mb-8 max-w-md font-inter">
                India's most followed DevOps & Cloud mentor with over 1 million learners worldwide. Red Hat Certified Expert with 22+ years of enterprise technology experience — specializing in Linux, Kubernetes, OpenShift AI, MLOps, GenAIOps, and cutting-edge AI systems. Founder of LinuxWorld Informatics Pvt Ltd.
              </p>

              <div className="flex items-center gap-3 flex-wrap justify-center lg:justify-start">
                {socialLinks.map((social, i) => {
                  const Icon = social.icon;
                  return (
                    <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center cursor-pointer hover:border-white/[0.15] hover:scale-105 transition-all duration-300">
                      <Icon className="w-4 h-4" style={{ color: social.color }} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Stats & Skills */}
          <div style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateX(0)' : 'translateX(40px)',
            transition: 'opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s',
          }} className="space-y-6">
            {/* Achievement cards */}
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((ach, i) => {
                const Icon = ach.icon;
                return (
                  <div key={ach.label}
                    className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-[#E10600]/15 transition-all duration-300 group"
                    style={{
                      opacity: inView ? 1 : 0,
                      transform: inView ? 'scale(1)' : 'scale(0.95)',
                      transition: `opacity 0.5s ease ${0.3 + i * 0.08}s, transform 0.5s ease ${0.3 + i * 0.08}s, border-color 0.3s`,
                    }}
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#E10600]/[0.08] border border-[#E10600]/[0.12] flex items-center justify-center mb-4 group-hover:border-[#E10600]/25 transition-colors">
                      <Icon className="w-4 h-4 text-[#E10600]" />
                    </div>
                    <div className="text-xl font-bold text-white mb-1 font-sora">{ach.label}</div>
                    <div className="text-white/35 text-xs font-space">{ach.desc}</div>
                  </div>
                );
              })}
            </div>



            {/* Quote */}
            <div className="relative p-6 rounded-2xl border border-[#E10600]/10 bg-[#E10600]/[0.02]">
              <div className="absolute top-4 left-5 text-3xl text-[#E10600]/15 font-serif leading-none">"</div>
              <p className="text-white/50 text-sm leading-relaxed italic pl-4 font-inter">
                Technology is not just about tools — it's about empowering humans to solve real-world problems at scale.
              </p>
              <p className="text-[#E10600] text-xs font-semibold mt-4 font-space">— Mr Vimal Daga</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
