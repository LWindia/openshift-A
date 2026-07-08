'use client';

import { useInView } from '@/hooks/useInView';
import { Shield, FlaskConical, Rocket, Code2, BarChart2, Globe } from 'lucide-react';

const features = [
  { icon: Shield, title: 'Enterprise-Ready', desc: 'Built on Red Hat OpenShift — the gold standard for enterprise Kubernetes. Production-grade from day one.' },
  { icon: FlaskConical, title: 'Hands-On Labs', desc: 'Every concept backed by real lab exercises. You write code, run pipelines, and deploy models — not just watch.' },
  { icon: Rocket, title: 'Production Deployment', desc: 'Learn to ship AI models to production with monitoring, auto-scaling, and enterprise governance baked in.' },
  { icon: Code2, title: 'Live Projects', desc: 'Build complete GenAI applications — RAG pipelines, agentic workflows, and LLM APIs — from scratch.' },
  { icon: BarChart2, title: 'Real-World MLOps', desc: 'Master Kubeflow Pipelines, model registries, data drift detection, and A/B testing for actual ML systems.' },
  { icon: Globe, title: 'Industry Use Cases', desc: 'Apply knowledge to real enterprise scenarios across finance, healthcare, and cloud-native AI systems.' },
];

export default function Features() {
  const { ref, inView } = useInView();

  return (
    <section className="relative section-spacing overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-dots opacity-40" />

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8" ref={ref as any}>
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12" style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}>
          <div className="section-badge mb-8">
            <span>Why This Training</span>
          </div>
          <h2 className="heading-lg text-[clamp(1.75rem,4vw,3.5rem)] text-white mb-6">
            Not a Course.{' '}
            <span className="gradient-text-red">A Transformation.</span>
          </h2>
          <p className="body-lg max-w-2xl mx-auto">
            Six pillars that separate this training from everything else on the market.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="group relative p-8 rounded-2xl bg-[#0A0A0A] border border-white/[0.06] hover:border-[#E10600]/20 transition-all duration-500 hover:-translate-y-1"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(30px)',
                  transition: `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s, border-color 0.3s ease`,
                }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-[#E10600]/[0.08] border border-[#E10600]/[0.12] group-hover:border-[#E10600]/25 transition-colors duration-300">
                  <Icon className="w-5 h-5 text-[#E10600]" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-3 font-sora">{feat.title}</h3>
                <p className="text-white/40 text-[14px] leading-relaxed font-inter">{feat.desc}</p>

                {/* Subtle bottom line on hover */}
                <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#E10600]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
