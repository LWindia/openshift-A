'use client';

import { useInView } from '@/hooks/useInView';
import { Server, Cpu, Brain, Activity, GitBranch, FlaskConical, Layers, Search, Bot, Network, Package, Rocket } from 'lucide-react';

const journeySteps = [
  { icon: Server, label: 'OpenShift AI', desc: 'Platform Setup & Projects', phase: 1 },
  { icon: Layers, label: 'Workbenches', desc: 'AI/ML Development Env', phase: 1 },
  { icon: Package, label: 'Model Serving', desc: 'Deploy & Serve Models', phase: 2 },
  { icon: Brain, label: 'Predictive AI', desc: 'OpenVINO Runtime', phase: 2 },
  { icon: Cpu, label: 'Generative AI', desc: 'LLM with vLLM', phase: 2 },
  { icon: Activity, label: 'Monitoring', desc: 'TrustyAI & Observability', phase: 3 },
  { icon: GitBranch, label: 'Kubeflow', desc: 'Pipeline Development', phase: 3 },
  { icon: FlaskConical, label: 'Data Pipelines', desc: 'Elyra & SDK', phase: 3 },
  { icon: Search, label: 'GenAI Eval', desc: 'Model Selection & Optimization', phase: 4 },
  { icon: Network, label: 'RAG', desc: 'Retrieval-Augmented Gen', phase: 4 },
  { icon: Bot, label: 'Agentic AI', desc: 'Autonomous AI Workflows', phase: 4 },
  { icon: Rocket, label: 'Production', desc: 'Enterprise Deployment', phase: 4 },
];

const phases = [
  { num: 1, label: 'Foundation' },
  { num: 2, label: 'Core AI' },
  { num: 3, label: 'MLOps' },
  { num: 4, label: 'GenAI & Prod' },
];

export default function LearningJourney() {
  const { ref, inView } = useInView();

  return (
    <section id="curriculum" className="relative section-spacing overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[600px] h-[300px] opacity-[0.03]"
          style={{ background: 'radial-gradient(ellipse at left bottom, #E10600 0%, transparent 60%)', filter: 'blur(80px)' }} />
      </div>

      <div className="max-w-[1200px] mx-auto px-8" ref={ref as any}>
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12" style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}>
          <div className="section-badge mb-8">
            <span>Learning Journey</span>
          </div>
          <h2 className="heading-lg text-[clamp(2rem,4vw,3.5rem)] text-white mb-6">
            Your Path to{' '}
            <span className="gradient-text-red">AI Mastery</span>
          </h2>
          <p className="body-lg max-w-2xl mx-auto">
            A structured roadmap from platform fundamentals to production-grade AI.
          </p>
        </div>

        {/* Phase labels */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-16" style={{
          opacity: inView ? 1 : 0,
          transition: 'opacity 0.6s ease 0.2s',
        }}>
          {phases.map((phase) => (
            <div key={phase.num} className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              <div className="w-8 h-8 rounded-lg bg-[#E10600]/[0.08] border border-[#E10600]/[0.15] flex items-center justify-center text-xs font-bold text-[#E10600] font-sora">
                {phase.num}
              </div>
              <span className="text-white/50 text-sm font-space">{phase.label}</span>
            </div>
          ))}
        </div>

        {/* Journey grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {journeySteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.label}
                className="group relative p-6 rounded-2xl border border-white/[0.06] bg-white/[0.015] hover:border-[#E10600]/20 hover:bg-[#E10600]/[0.02] transition-all duration-300 cursor-default"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(25px)',
                  transition: `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s, border-color 0.3s, background 0.3s`,
                }}
              >
                {/* Phase badge */}
                <div className="absolute top-4 right-4 w-5 h-5 rounded-full bg-[#E10600]/[0.08] border border-[#E10600]/[0.15] flex items-center justify-center">
                  <span className="text-[#E10600] text-[9px] font-bold font-sora">{step.phase}</span>
                </div>

                <div className="w-10 h-10 rounded-xl mb-4 flex items-center justify-center bg-[#E10600]/[0.06] border border-[#E10600]/[0.12] group-hover:border-[#E10600]/25 transition-colors">
                  <Icon className="w-4.5 h-4.5 text-[#E10600]" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-1.5 font-sora">{step.label}</h3>
                <p className="text-white/35 text-xs leading-snug font-inter">{step.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="mt-12 p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06]" style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.6s ease 0.8s, transform 0.6s ease 0.8s',
        }}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-white/40 text-sm font-space">Learning Progress Path</span>
            <span className="text-[#E10600] text-sm font-semibold font-space">Foundation → Mastery</span>
          </div>
          <div className="relative h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #E10600 0%, #FF4136 100%)',
                width: inView ? '100%' : '0%',
                transition: 'width 2.5s ease 1s',
              }}
            />
          </div>
          <div className="flex justify-between mt-3">
            {phases.map((p) => (
              <span key={p.num} className="text-white/25 text-[11px] font-space">{p.label}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
