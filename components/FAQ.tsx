'use client';

import { useInView } from '@/hooks/useInView';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  { q: 'Who is this training designed for?', a: 'This training is ideal for data scientists, ML engineers, DevOps engineers, cloud architects, and software developers who want to operationalize AI/ML workloads in enterprise Kubernetes environments using Red Hat OpenShift AI.' },
  { q: 'What prerequisites do I need?', a: 'Basic familiarity with Python and Linux command line is helpful. Some exposure to containers (Docker) and cloud concepts is beneficial but not mandatory — we introduce all necessary concepts progressively.' },
  { q: 'Is this live training or pre-recorded?', a: 'This is a live training program delivered by Mr Vimal Daga. You get real-time interaction, Q&A sessions, hands-on lab guidance, and direct feedback from the instructor.' },
  { q: 'Will I get access to OpenShift AI environment for practice?', a: 'Yes. The training includes hands-on lab environments with real OpenShift AI clusters, Kubeflow Pipelines, Jupyter workbenches, and model serving infrastructure — so you practice on production-grade systems.' },
  { q: 'What AI/ML frameworks will I work with?', a: 'You will work with Kubeflow Pipelines, Elyra, vLLM (for LLMs), OpenVINO (for predictive models), TrustyAI (monitoring), Jupyter workbenches, and the complete Red Hat OpenShift AI platform.' },
  { q: 'Will I learn to build RAG and Agentic AI systems?', a: 'Yes — the final module specifically covers building production-ready GenAI applications using RAG workflows, agentic AI patterns, and trustworthy AI practices on OpenShift AI.' },
  { q: 'Is there a certificate upon completion?', a: 'Yes, you will receive a certificate of completion from the training provider upon successfully completing the live training sessions and associated labs.' },
  { q: 'How is this different from the official Red Hat training?', a: "This live training by Mr Vimal Daga goes beyond official certification prep — it includes real-world use cases, production deployment patterns, advanced GenAI application building, and direct mentorship." },
];

export default function FAQ() {
  const { ref, inView } = useInView();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="faq" className="relative section-spacing overflow-hidden">
      <div className="max-w-[800px] mx-auto px-5 sm:px-8" ref={ref as any}>
        {/* Header */}
        <div className="text-center mb-12" style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}>
          <div className="section-badge mb-8">
            <span>FAQ</span>
          </div>
          <h2 className="heading-lg text-[clamp(2rem,4vw,3.5rem)] text-white">
            Common{' '}
            <span className="gradient-text-red">Questions</span>
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="rounded-2xl border overflow-hidden transition-all duration-300"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(16px)',
                  transition: `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s, border-color 0.3s, background 0.3s`,
                  borderColor: isOpen ? 'rgba(225,6,0,0.2)' : 'rgba(255,255,255,0.05)',
                  background: isOpen ? 'rgba(225,6,0,0.02)' : 'rgba(255,255,255,0.01)',
                }}
              >
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                >
                  <span className="font-semibold text-[15px] font-sora transition-colors duration-300"
                    style={{ color: isOpen ? 'white' : 'rgba(255,255,255,0.75)' }}>
                    {faq.q}
                  </span>
                  <div className="w-7 h-7 rounded-lg flex-shrink-0 flex items-center justify-center transition-all duration-300"
                    style={{ background: isOpen ? '#E10600' : 'rgba(255,255,255,0.04)', border: isOpen ? 'none' : '1px solid rgba(255,255,255,0.08)' }}>
                    {isOpen ? <Minus className="w-3.5 h-3.5 text-white" /> : <Plus className="w-3.5 h-3.5 text-white/50" />}
                  </div>
                </button>

                <div style={{
                  maxHeight: isOpen ? '200px' : '0',
                  opacity: isOpen ? 1 : 0,
                  overflow: 'hidden',
                  transition: 'max-height 0.4s ease, opacity 0.3s ease',
                }}>
                  <div className="px-6 pb-6">
                    <div className="h-px bg-white/[0.04] mb-4" />
                    <p className="text-white/45 text-sm leading-relaxed font-inter">{faq.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-16" style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.6s ease 0.6s, transform 0.6s ease 0.6s',
        }}>
          <p className="text-white/35 text-sm mb-3 font-inter">Still have questions?</p>
          <a href="https://wa.me/919772201449" target="_blank" rel="noopener noreferrer" className="text-[#E10600] font-semibold text-sm hover:underline font-space">
            Contact us →
          </a>
        </div>
      </div>
    </section>
  );
}
