'use client';

import { useInView } from '@/hooks/useInView';
import { useState } from 'react';
import { Terminal, Code2, Server, GitBranch, Cpu } from 'lucide-react';

const tabs = [
  { id: 'dashboard', label: 'OpenShift AI', icon: Server },
  { id: 'kubeflow', label: 'Kubeflow', icon: GitBranch },
  { id: 'notebook', label: 'Jupyter', icon: Code2 },
  { id: 'serving', label: 'Model Serving', icon: Cpu },
  { id: 'terminal', label: 'Terminal', icon: Terminal },
];

const tabContent: Record<string, React.ReactNode> = {
  dashboard: (
    <div className="p-5 font-mono text-xs space-y-3">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        <span className="text-emerald-400 text-[11px]">OpenShift AI Dashboard</span>
        <span className="text-white/15 ml-auto text-[9px]">rhods-dashboard</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {['Data Science Projects', 'Model Serving', 'Pipelines', 'Model Registry'].map((item, i) => (
          <div key={item} className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
            <div className="text-white/40 text-[9px] mb-1">{item}</div>
            <div className="text-[#E10600] font-semibold text-xs">{['3 Active', '2 Deployed', '5 Runs', '8 Models'][i]}</div>
          </div>
        ))}
      </div>
      <div className="p-3 rounded-lg bg-[#E10600]/[0.04] border border-[#E10600]/[0.12]">
        <div className="text-[#E10600] text-[9px] mb-2 uppercase tracking-wider font-medium">Active Pipeline</div>
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <div className="h-full w-3/4 rounded-full bg-[#E10600]" />
          </div>
          <span className="text-white/40 text-[9px]">75%</span>
        </div>
      </div>
    </div>
  ),
  kubeflow: (
    <div className="p-5 font-mono text-xs space-y-3">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-emerald-400 text-[11px]">Kubeflow Pipeline Editor</span>
      </div>
      <div className="relative h-28 bg-white/[0.02] rounded-lg border border-white/[0.04] p-3">
        <svg className="w-full h-full" viewBox="0 0 400 100" fill="none">
          {[{ x: 20, label: 'Data Load' }, { x: 110, label: 'Preprocess' }, { x: 200, label: 'Train' }, { x: 290, label: 'Evaluate' }, { x: 360, label: 'Deploy' }].map((node, i, arr) => (
            <g key={node.label}>
              <rect x={node.x} y="32" width="70" height="32" rx="6" fill={i < 3 ? 'rgba(225,6,0,0.08)' : 'rgba(255,255,255,0.02)'} stroke={i < 3 ? 'rgba(225,6,0,0.3)' : 'rgba(255,255,255,0.08)'} strokeWidth="1"/>
              <text x={node.x + 35} y="52" textAnchor="middle" fill={i < 3 ? '#E10600' : 'rgba(255,255,255,0.3)'} fontSize="8" fontFamily="monospace">{node.label}</text>
              {i > 0 && <line x1={node.x} y1="48" x2={arr[i-1].x + 70} y2="48" stroke={i < 3 ? 'rgba(225,6,0,0.3)' : 'rgba(255,255,255,0.06)'} strokeWidth="1"/>}
            </g>
          ))}
        </svg>
      </div>
      <div className="flex gap-2">
        <div className="flex-1 p-2 rounded-lg bg-white/[0.02] border border-white/[0.04] text-[9px]">
          <span className="text-white/25">Run: </span><span className="text-emerald-400">#247</span>
        </div>
        <div className="flex-1 p-2 rounded-lg bg-white/[0.02] border border-white/[0.04] text-[9px]">
          <span className="text-white/25">Status: </span><span className="text-[#E10600]">Running</span>
        </div>
      </div>
    </div>
  ),
  notebook: (
    <div className="p-5 font-mono text-[10px] space-y-1.5">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
        <span className="text-amber-400 text-[10px]">Jupyter — model_training.ipynb</span>
      </div>
      {[
        { cell: 'In [1]:', code: 'from rhods_tools import OpenShiftAI', out: null },
        { cell: 'In [2]:', code: 'client = OpenShiftAI(project="fraud")\nclient.connect()', out: 'Connected ✓' },
        { cell: 'In [3]:', code: 'model = client.train(\n  dataset="s3://fraud-v2",\n  gpu=True\n)', out: 'Job submitted: fraud-v2-a4f3' },
      ].map((item, i) => (
        <div key={i} className="space-y-0.5">
          <div className="flex gap-2">
            <span className="text-[#E10600]/50 shrink-0">{item.cell}</span>
            <pre className="text-sky-300/70 whitespace-pre-wrap">{item.code}</pre>
          </div>
          {item.out && <div className="pl-12 text-emerald-400/60">{item.out}</div>}
        </div>
      ))}
      <div className="flex items-center gap-2 mt-1">
        <span className="text-white/20">In [4]:</span>
        <div className="w-1.5 h-3 bg-[#E10600]/50 animate-blink" />
      </div>
    </div>
  ),
  serving: (
    <div className="p-5 font-mono text-xs space-y-2.5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-emerald-400 text-[11px]">Model Serving — vLLM</span>
      </div>
      {[
        { name: 'fraud-detector-v2', runtime: 'OpenVINO', status: 'Running' },
        { name: 'llama-3-8b', runtime: 'vLLM', status: 'Running' },
        { name: 'embedding-bge', runtime: 'vLLM', status: 'Scaling' },
      ].map((model) => (
        <div key={model.name} className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05]">
          <div className="flex items-center justify-between">
            <span className="text-white/60 text-[10px]">{model.name}</span>
            <span className={`text-[8px] px-1.5 py-0.5 rounded-full ${model.status === 'Running' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>{model.status}</span>
          </div>
          <div className="text-[9px] text-white/25 mt-1">Runtime: <span className="text-[#E10600]">{model.runtime}</span></div>
        </div>
      ))}
    </div>
  ),
  terminal: (
    <div className="p-5 font-mono text-[10px] space-y-1">
      <div className="flex items-center gap-2 mb-3">
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-[#E10600]/60" />
          <div className="w-2 h-2 rounded-full bg-amber-500/60" />
          <div className="w-2 h-2 rounded-full bg-emerald-500/60" />
        </div>
        <span className="text-white/20">bash</span>
      </div>
      {[
        { cmd: 'oc project data-science', out: 'Now using project "data-science"' },
        { cmd: 'oc get pods -l app=model-serving', out: 'llama-3-8b-7kjx2   1/1   Running   0\nfraud-det-m2np1    1/1   Running   0' },
        { cmd: 'oc get inferenceservice', out: 'fraud-detector   https://fraud.apps   True\nllama-3-8b       https://llm.apps     True' },
      ].map((line, i) => (
        <div key={i} className="space-y-0.5">
          <div><span className="text-[#E10600]">$ </span><span className="text-white/70">{line.cmd}</span></div>
          <pre className="text-emerald-400/50 whitespace-pre-wrap pl-3">{line.out}</pre>
        </div>
      ))}
      <div className="mt-1"><span className="text-[#E10600]">$ </span><span className="text-white/50 animate-blink">▊</span></div>
    </div>
  ),
};

export default function DemoPreview() {
  const { ref, inView } = useInView();
  const [activeTab, setActiveTab] = useState('dashboard');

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
            <span>Live Demo</span>
          </div>
          <h2 className="heading-lg text-[clamp(1.75rem,4vw,3.5rem)] text-white mb-6">
            See What You'll{' '}
            <span className="gradient-text-red">Build</span>
          </h2>
          <p className="body-lg max-w-2xl mx-auto">
            Real tools, real environments, real production systems.
          </p>
        </div>

        {/* Split Layout: Demo Left + Image Right */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s',
          }}
        >
          {/* Left: Interactive Demo */}
          <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0A0A0A]"
            style={{ boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}>

            {/* Tab bar */}
            <div className="p-3 bg-[#070707] border-b border-white/[0.04]">
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[10px] font-medium whitespace-nowrap transition-all duration-200 font-space"
                      style={{
                        background: activeTab === tab.id ? 'rgba(225,6,0,0.1)' : 'transparent',
                        color: activeTab === tab.id ? '#E10600' : 'rgba(255,255,255,0.35)',
                        border: activeTab === tab.id ? '1px solid rgba(225,6,0,0.2)' : '1px solid transparent',
                      }}
                    >
                      <Icon className="w-3 h-3" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Content */}
            <div className="min-h-[300px]">
              <div key={activeTab} style={{ animation: 'fade-up 0.3s ease forwards' }}>
                {tabContent[activeTab]}
              </div>
            </div>
          </div>

          {/* Right: Image */}
          <div className="relative flex items-center justify-center">
            {/* Glow behind image */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-3/4 h-3/4 rounded-full opacity-15"
                style={{ background: 'radial-gradient(circle, #E10600 0%, transparent 70%)', filter: 'blur(60px)' }} />
            </div>

            {/* Image container */}
            <div className="relative w-full rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0A0A0A]"
              style={{ boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}>
              <img
                src="https://res.cloudinary.com/dj5qsxew9/image/upload/v1783510137/component2_isir8i.png"
                alt="OpenShift AI Platform"
                className="w-full h-auto object-contain"
              />

              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-20 h-20 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-[#E10600]/50 to-transparent" />
                <div className="absolute top-0 left-0 h-full w-px bg-gradient-to-b from-[#E10600]/50 to-transparent" />
              </div>
              <div className="absolute bottom-0 right-0 w-20 h-20 pointer-events-none">
                <div className="absolute bottom-0 right-0 w-full h-px bg-gradient-to-l from-[#E10600]/50 to-transparent" />
                <div className="absolute bottom-0 right-0 h-full w-px bg-gradient-to-t from-[#E10600]/50 to-transparent" />
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-3 -right-3 px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/[0.1] shadow-xl">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-white/70 text-[10px] font-space font-medium">Production Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
