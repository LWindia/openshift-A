'use client';

import { useInView } from '@/hooks/useInView';
import { Shield, Zap, Brain, Server, GitBranch, BarChart2 } from 'lucide-react';

const timelineItems = [
  { icon: Server, title: 'OpenShift AI Platform', desc: 'A complete MLOps and GenAIOps platform built on Kubernetes — enterprise-grade, production-ready.', color: '#E10600' },
  { icon: Brain, title: 'Model Lifecycle Management', desc: 'Train, test, validate, and deploy AI models with full traceability and governance.', color: '#E10600' },
  { icon: GitBranch, title: 'Data Science Pipelines', desc: 'Automate AI/ML workflows using Kubeflow Pipelines and Elyra for repeatable experiments.', color: '#E10600' },
  { icon: Zap, title: 'GenAI at Scale', desc: 'Build and serve LLMs, RAG applications, and agentic AI systems with vLLM and OpenVINO.', color: '#E10600' },
  { icon: BarChart2, title: 'AI Monitoring & TrustyAI', desc: 'Monitor deployed models for bias, data drift, and performance with enterprise observability tools.', color: '#E10600' },
  { icon: Shield, title: 'Production Deployment', desc: 'Ship complete, intelligent, ethical AI solutions to production with confidence and control.', color: '#E10600' },
];

export default function AboutSection() {
  const { ref, inView } = useInView();

  return (
    <section id="about" className="relative section-spacing overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, #E10600 0%, transparent 70%)', filter: 'blur(100px)' }} />
      </div>

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8" ref={ref as any}>
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16" style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}>
          <div className="section-badge mb-8">
            <span>About the Training</span>
          </div>
          <h2 className="heading-lg text-[clamp(1.75rem,4vw,3.5rem)] text-white mb-6">
            Operationalize AI at{' '}
            <span className="gradient-text-red">Enterprise Scale</span>
          </h2>
          <p className="body-lg max-w-2xl mx-auto">
            This comprehensive live training equips you with end-to-end skills to manage the complete life cycle of modern AI applications — from development to production deployment on Red Hat OpenShift AI.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/[0.08] to-transparent" />

          <div className="flex flex-col gap-12">
            {timelineItems.map((item, i) => {
              const Icon = item.icon;
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={item.title}
                  className={`relative flex items-start gap-8 lg:gap-0 ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'translateY(0)' : 'translateY(30px)',
                    transition: `opacity 0.7s ease ${i * 0.1}s, transform 0.7s ease ${i * 0.1}s`,
                  }}
                >
                  <div className={`w-full lg:w-[calc(50%-40px)] ${isLeft ? 'lg:text-right lg:pr-0' : 'lg:text-left lg:pl-0'}`}>
                    <div className={`p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:border-[#E10600]/20 hover:bg-[#E10600]/[0.02] transition-all duration-400 group ${isLeft ? 'lg:ml-auto' : 'lg:mr-auto'} max-w-md`}>
                      <div className={`flex items-start gap-4 ${isLeft ? 'lg:flex-row-reverse lg:text-right' : ''}`}>
                        <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#E10600]/[0.08] border border-[#E10600]/[0.15] group-hover:border-[#E10600]/30 transition-colors">
                          <Icon className="w-5 h-5 text-[#E10600]" />
                        </div>
                        <div>
                          <h3 className="text-white font-semibold text-[15px] mb-2 font-sora">{item.title}</h3>
                          <p className="text-white/40 text-sm leading-relaxed font-inter">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border border-[#E10600]/40 bg-[#050505] items-center justify-center z-10">
                    <div className="w-2 h-2 rounded-full bg-[#E10600]" />
                  </div>

                  {/* Mobile dot */}
                  <div className="lg:hidden absolute left-6 -translate-x-1/2 w-3 h-3 rounded-full border border-[#E10600]/40 bg-[#050505] z-10 top-8" />

                  <div className="hidden lg:block w-[calc(50%-40px)]" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4" style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease 0.6s, transform 0.8s ease 0.6s',
        }}>
          {[
            { label: 'Total Modules', value: '9', suffix: '+' },
            { label: 'Live Sessions', value: 'Live', suffix: '' },
            { label: 'Hands-On Labs', value: '100', suffix: '%' },
            { label: 'Production Focus', value: 'Real', suffix: '' },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
              <div className="text-3xl font-bold text-[#E10600] mb-2 font-sora">
                {stat.value}<span className="text-[#E10600]/60">{stat.suffix}</span>
              </div>
              <div className="text-white/35 text-xs font-space tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
