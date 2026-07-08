'use client';

import { useInView } from '@/hooks/useInView';
import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Ravi Kumar', role: 'MLOps Engineer', company: 'Infosys', avatar: 'RK', stars: 5,
    text: 'This training completely changed how I think about AI deployment. The hands-on Kubeflow pipeline exercises and the TrustyAI monitoring module are unlike anything I\'ve seen in other courses. Deployed my first production LLM within 2 weeks of completing this.',
    highlight: 'Deployed first production LLM in 2 weeks',
  },
  {
    name: 'Priya Sharma', role: 'Senior Data Scientist', company: 'Wipro', avatar: 'PS', stars: 5,
    text: 'Vimal sir\'s teaching style makes complex enterprise AI concepts feel natural. The RAG workflow and agentic AI sessions were mind-blowing. Our team now runs 3 production AI models on OpenShift AI thanks to what we learned here.',
    highlight: '3 production AI models deployed',
  },
  {
    name: 'Arjun Mehta', role: 'DevOps Architect', company: 'TCS', avatar: 'AM', stars: 5,
    text: "I've taken many cloud and AI courses but this is the first one that actually shows you enterprise-grade production deployment. The OpenShift + Kubeflow + vLLM combination is exactly what the industry needs right now.",
    highlight: 'First enterprise-grade production training',
  },
  {
    name: 'Sneha Patel', role: 'AI/ML Lead', company: 'HCL Technologies', avatar: 'SP', stars: 5,
    text: 'The depth of content is exceptional — from workbench setup to advanced Kubeflow pipelines to GenAI model evaluation. I especially loved the live demo sessions where everything just works in real OpenShift clusters.',
    highlight: 'End-to-end GenAI expertise gained',
  },
  {
    name: 'Vikram Singh', role: 'Cloud Architect', company: 'Accenture', avatar: 'VS', stars: 5,
    text: 'Worth every minute. The architecture section alone saved me months of trial and error. Understanding the full ML lifecycle on OpenShift AI is exactly what my team needed.',
    highlight: 'Saved months of trial and error',
  },
];

export default function Testimonials() {
  const { ref, inView } = useInView();
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);

  const goTo = (idx: number) => {
    setFading(true);
    setTimeout(() => {
      setCurrent(idx);
      setFading(false);
    }, 200);
  };

  const prev = () => goTo((current - 1 + testimonials.length) % testimonials.length);
  const next = () => goTo((current + 1) % testimonials.length);

  return (
    <section className="relative section-spacing overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8" ref={ref as any}>
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12" style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}>
          <div className="section-badge mb-8">
            <span>Testimonials</span>
          </div>
          <h2 className="heading-lg text-[clamp(2rem,4vw,3.5rem)] text-white mb-6">
            What Learners{' '}
            <span className="gradient-text-red">Say</span>
          </h2>
        </div>

        <div style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.2s' }}>
          {/* Featured testimonial */}
          <div className="relative max-w-3xl mx-auto mb-12">
            <div
              className="relative p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl border border-white/[0.06] bg-[#0A0A0A] overflow-hidden"
              style={{
                opacity: fading ? 0 : 1,
                transform: fading ? 'translateY(8px)' : 'translateY(0)',
                transition: 'opacity 0.2s ease, transform 0.2s ease',
              }}
            >
              {/* Quote icon */}
              <div className="absolute top-8 right-10 opacity-[0.04]">
                <Quote className="w-20 h-20 text-[#E10600]" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-8">
                {Array.from({ length: testimonials[current].stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#E10600] fill-[#E10600]" />
                ))}
              </div>

              {/* Text */}
              <p className="text-white/60 text-lg leading-relaxed mb-8 relative z-10 font-inter">
                "{testimonials[current].text}"
              </p>

              {/* Highlight badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E10600]/[0.05] border border-[#E10600]/[0.12] mb-8">
                <div className="w-1.5 h-1.5 rounded-full bg-[#E10600]" />
                <span className="text-[#E10600] text-xs font-medium font-space">{testimonials[current].highlight}</span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[#E10600]/[0.1] border border-[#E10600]/[0.2]">
                  <span className="text-white font-semibold text-sm font-sora">{testimonials[current].avatar}</span>
                </div>
                <div>
                  <div className="text-white font-semibold text-[15px] font-sora">{testimonials[current].name}</div>
                  <div className="text-white/35 text-sm font-space">{testimonials[current].role} · {testimonials[current].company}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6">
            <button onClick={prev} className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center hover:border-[#E10600]/20 transition-all duration-300 group">
              <ChevronLeft className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => goTo(i)} className="transition-all duration-300 rounded-full"
                  style={{ width: i === current ? '24px' : '8px', height: '8px', background: i === current ? '#E10600' : 'rgba(255,255,255,0.1)' }} />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center hover:border-[#E10600]/20 transition-all duration-300 group">
              <ChevronRight className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Mini cards */}
        </div>
      </div>
    </section>
  );
}
