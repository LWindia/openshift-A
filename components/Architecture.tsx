'use client';

import { useInView } from '@/hooks/useInView';
import { useEffect, useState } from 'react';
import { User, Server, GitBranch, FlaskConical, Package, Cpu, BarChart2, Rocket } from 'lucide-react';

const pipeline = [
  { icon: User, label: 'Developer', sublabel: 'Data Scientist', color: '#E10600' },
  { icon: Server, label: 'OpenShift AI', sublabel: 'Platform', color: '#E10600' },
  { icon: GitBranch, label: 'Kubeflow', sublabel: 'Pipelines', color: '#E10600' },
  { icon: FlaskConical, label: 'Model Training', sublabel: 'GPU Cluster', color: '#E10600' },
  { icon: Package, label: 'Model Registry', sublabel: 'Versioning', color: '#E10600' },
  { icon: Cpu, label: 'Model Serving', sublabel: 'vLLM / OpenVINO', color: '#E10600' },
  { icon: BarChart2, label: 'Monitoring', sublabel: 'TrustyAI', color: '#E10600' },
  { icon: Rocket, label: 'Production', sublabel: 'Enterprise AI', color: '#E10600' },
];

export default function Architecture() {
  const { ref, inView } = useInView();
  const [flowStep, setFlowStep] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const interval = setInterval(() => {
      setFlowStep(prev => (prev + 1) % pipeline.length);
    }, 1000);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <section id="architecture" className="relative section-spacing overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, #E10600 0%, transparent 70%)', filter: 'blur(100px)' }} />
      </div>

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8" ref={ref as any}>
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12" style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}>
          <div className="section-badge mb-8">
            <span>Architecture</span>
          </div>
          <h2 className="heading-lg text-[clamp(2rem,4vw,3.5rem)] text-white mb-6">
            Enterprise AI{' '}
            <span className="gradient-text-red">Pipeline</span>
          </h2>
          <p className="body-lg max-w-2xl mx-auto">
            The complete MLOps workflow you'll master — from developer workstation to production AI.
          </p>
        </div>

        {/* Pipeline Diagram */}
        <div
          className="relative p-5 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl border border-white/[0.06] bg-[#0A0A0A] overflow-hidden"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s',
          }}
        >
          {/* Dot pattern */}
          <div className="absolute inset-0 bg-dots opacity-30 pointer-events-none" />

          {/* Title bar */}
          <div className="flex items-center gap-3 mb-12 relative z-10">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#E10600]/70" />
              <div className="w-3 h-3 rounded-full bg-white/10" />
              <div className="w-3 h-3 rounded-full bg-white/10" />
            </div>
            <span className="text-white/25 text-xs font-mono">openshift-ai-pipeline.yaml</span>
          </div>

          {/* Pipeline nodes - scrolling */}
          <div className="relative overflow-hidden pt-4">
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10 pointer-events-none" />

            <div className="flex items-center animate-scroll-pipeline">
              {[...pipeline, ...pipeline].map((node, i) => {
                const Icon = node.icon;
                const idx = i % pipeline.length;
                const isActive = flowStep >= idx;
                const isCurrent = flowStep === idx;

                return (
                  <div key={`${node.label}-${i}`} className="flex items-center flex-shrink-0">
                    <div className="relative flex flex-col items-center gap-3">
                      <div
                        className="relative w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-400"
                        style={{
                          background: isActive ? 'rgba(225,6,0,0.1)' : 'rgba(255,255,255,0.02)',
                          border: `1.5px solid ${isActive ? 'rgba(225,6,0,0.4)' : 'rgba(255,255,255,0.06)'}`,
                          boxShadow: isCurrent ? '0 0 24px rgba(225,6,0,0.3)' : 'none',
                          transform: isCurrent ? 'scale(1.08)' : 'scale(1)',
                        }}
                      >
                        <Icon className="w-5 h-5 transition-colors duration-300" style={{ color: isActive ? '#E10600' : 'rgba(255,255,255,0.25)' }} />
                      </div>

                      <div className="text-center min-w-[80px]">
                        <div className="text-[11px] font-medium font-space transition-colors duration-300"
                          style={{ color: isActive ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.3)' }}>
                          {node.label}
                        </div>
                        <div className="text-[10px] text-white/20 mt-0.5 font-inter">{node.sublabel}</div>
                      </div>

                      {/* Step number */}
                      <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white z-20 font-sora transition-all duration-300"
                        style={{
                          background: isActive ? '#E10600' : 'rgba(255,255,255,0.08)',
                          border: '2px solid #0A0A0A',
                          boxShadow: isActive ? '0 0 10px rgba(225,6,0,0.4)' : 'none',
                        }}>
                        {idx + 1}
                      </div>
                    </div>

                    {/* Connector */}
                    {(i < pipeline.length * 2 - 1) && (
                      <div className="mx-3 flex items-center flex-shrink-0" style={{ width: '40px' }}>
                        <div className="w-full h-px transition-colors duration-300"
                          style={{ background: flowStep > idx ? 'rgba(225,6,0,0.4)' : 'rgba(255,255,255,0.06)' }} />
                        <svg width="6" height="6" viewBox="0 0 6 6" fill="none" className="absolute right-0">
                          <path d="M0 3h5M3 1l2 2-2 2" stroke={flowStep > idx ? '#E10600' : 'rgba(255,255,255,0.15)'} strokeWidth="1" strokeLinecap="round"/>
                        </svg>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Status bar */}
          <div className="mt-12 flex flex-wrap items-center gap-6 pt-6 border-t border-white/[0.04] relative z-10">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-white/30 text-xs font-mono">Pipeline Active</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-white/30 text-xs font-mono">Stage:</span>
              <span className="text-[#E10600] text-xs font-mono font-semibold">{pipeline[flowStep].label}</span>
            </div>
            <div className="ml-auto text-white/15 text-xs font-mono hidden md:block">
              openshift-ai.cluster.local
            </div>
          </div>
        </div>

        {/* Architecture details */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          {[
            { title: 'Infrastructure', items: ['Red Hat OpenShift', 'Kubernetes', 'GPU Nodes', 'Object Storage'] },
            { title: 'AI Platform', items: ['Kubeflow Pipelines', 'Model Registry', 'Jupyter Workbench', 'Elyra'] },
            { title: 'Serving & Monitoring', items: ['vLLM Runtime', 'OpenVINO', 'TrustyAI', 'Prometheus'] },
          ].map((block, i) => (
            <div key={block.title}
              className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.015]"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(20px)',
                transition: `opacity 0.5s ease ${0.5 + i * 0.1}s, transform 0.5s ease ${0.5 + i * 0.1}s`,
              }}
            >
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-1 h-4 rounded-full bg-[#E10600]" />
                <h4 className="text-white font-semibold text-sm font-space">{block.title}</h4>
              </div>
              <div className="flex flex-col gap-3">
                {block.items.map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <div className="w-1 h-1 rounded-full bg-[#E10600]/40" />
                    <span className="text-white/40 text-sm font-inter">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
