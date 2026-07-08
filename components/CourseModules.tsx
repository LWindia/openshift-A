'use client';

import { useInView } from '@/hooks/useInView';
import { useState } from 'react';
import { Server, Layers, Package, Cpu, Activity, GitBranch, FlaskConical, Brain, Bot } from 'lucide-react';

const modules = [
  { number: '01', icon: Server, title: 'Introduction to OpenShift AI', desc: 'Identify how OpenShift AI provides a complete MLOps and GenAIOps platform. Configure data science projects for team collaboration.', tags: ['MLOps', 'GenAIOps', 'Platform'], duration: 'Session 1' },
  { number: '02', icon: Layers, title: 'Using Workbenches for AI/ML Development', desc: 'Use workbench environments for AI/ML development and connect them to data sources and stores.', tags: ['Workbench', 'Jupyter', 'Data Sources'], duration: 'Session 2' },
  { number: '03', icon: Package, title: 'Fundamentals of Model Serving', desc: 'Prepare, deploy, and serve models using OpenShift AI model serving capabilities.', tags: ['Model Serving', 'Deployment', 'APIs'], duration: 'Session 3' },
  { number: '04', icon: Cpu, title: 'Serving Generative and Predictive AI Models', desc: 'Deploy and serve AI models with specific runtimes, including OpenVINO for predictive models and vLLM for large language models.', tags: ['OpenVINO', 'vLLM', 'LLM', 'GenAI'], duration: 'Session 4' },
  { number: '05', icon: Activity, title: 'Monitoring AI Models', desc: 'Monitor deployed models for bias, data drift, and performance using TrustyAI and observability tools for reliable and ethical AI in production.', tags: ['TrustyAI', 'Bias', 'Monitoring'], duration: 'Session 5' },
  { number: '06', icon: GitBranch, title: 'Introduction to Data Science Pipelines', desc: 'Create and manage basic data science pipelines using Elyra and Kubeflow SDK to automate fundamental AI/ML workflows.', tags: ['Elyra', 'Kubeflow', 'Automation'], duration: 'Session 6' },
  { number: '07', icon: FlaskConical, title: 'Advanced Kubeflow Pipelines', desc: 'Implement advanced pipeline features including container components, artifacts management, Kubernetes configuration, and systematic experimentation.', tags: ['Kubeflow', 'Artifacts', 'Experiments'], duration: 'Session 7' },
  { number: '08', icon: Brain, title: 'GenAI Model Selection & Evaluation', desc: "Systematically select, optimize, and evaluate large language models using RHOAI's model catalog, compression techniques, and evaluation frameworks.", tags: ['LLM Selection', 'Optimization', 'Evaluation'], duration: 'Session 8' },
  { number: '09', icon: Bot, title: 'Building GenAI Applications', desc: 'Build production-ready GenAI applications using industry patterns including RAG, agentic workflows, and trustworthy AI practices.', tags: ['RAG', 'Agentic AI', 'Production'], duration: 'Session 9' },
];

export default function CourseModules() {
  const { ref, inView } = useInView();
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="curriculum" className="relative section-spacing overflow-hidden">
      <div id="modules" className="absolute -top-20" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] opacity-[0.04]"
          style={{ background: 'linear-gradient(180deg, #E10600 0%, transparent 100%)', filter: 'blur(80px)' }} />
      </div>

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8" ref={ref as any}>
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12" style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}>
          <div className="section-badge mb-8">
            <span>Course Modules</span>
          </div>
          <h2 className="heading-lg text-[clamp(1.75rem,4vw,3.5rem)] text-white mb-6">
            9 Power-Packed{' '}
            <span className="gradient-text-red">Modules</span>
          </h2>
          <p className="body-lg max-w-2xl mx-auto">
            Each module is a deep dive into enterprise AI — practical, hands-on, and production-focused.
          </p>
        </div>

        {/* Module Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {modules.map((mod, i) => {
            const Icon = mod.icon;
            const isHovered = hovered === i;
            return (
              <div
                key={mod.number}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="group relative p-7 rounded-2xl border bg-[#0A0A0A] overflow-hidden cursor-default"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(30px)',
                  transition: `opacity 0.6s ease ${i * 0.06}s, transform 0.6s ease ${i * 0.06}s, border-color 0.3s ease, box-shadow 0.4s ease`,
                  borderColor: isHovered ? 'rgba(225,6,0,0.25)' : 'rgba(255,255,255,0.06)',
                  boxShadow: isHovered ? '0 16px 48px rgba(0,0,0,0.3), 0 0 0 1px rgba(225,6,0,0.1)' : 'none',
                }}
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-px transition-opacity duration-300"
                  style={{
                    background: 'linear-gradient(90deg, transparent, #E10600, transparent)',
                    opacity: isHovered ? 0.6 : 0,
                  }} />

                {/* Header */}
                <div className="flex items-start justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[#E10600]/[0.08] border border-[#E10600]/[0.12] group-hover:border-[#E10600]/25 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-[#E10600]" />
                  </div>
                  <div className="text-right">
                    <span className="text-white/[0.06] text-4xl font-bold leading-none font-sora">{mod.number}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="mb-1">
                  <span className="text-white/25 text-[10px] font-space tracking-wider">{mod.duration}</span>
                </div>
                <h3 className="text-white font-semibold text-[15px] mb-3 leading-snug font-sora">{mod.title}</h3>
                <p className="text-white/38 text-[13px] leading-relaxed mb-5 font-inter">{mod.desc}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {mod.tags.map((tag) => (
                    <span key={tag}
                      className="px-2.5 py-1 rounded-md text-[10px] font-medium font-space transition-all duration-300"
                      style={{
                        background: 'rgba(225,6,0,0.05)',
                        color: isHovered ? '#E10600' : 'rgba(255,255,255,0.3)',
                        border: `1px solid ${isHovered ? 'rgba(225,6,0,0.2)' : 'rgba(255,255,255,0.06)'}`,
                      }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
