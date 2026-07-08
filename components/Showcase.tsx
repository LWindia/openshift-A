'use client';

import { useInView } from '@/hooks/useInView';

const showcaseImages = [
  { src: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073101/Red_Hat_OpenShift_AI_tlnjw0.png', title: 'Red Hat OpenShift AI', category: 'Platform' },
  { src: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073101/develop_and_deploy_ai_ml_applications.png_cdhblw.webp', title: 'Develop & Deploy AI/ML', category: 'Development' },
  { src: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073101/Product_Documentation_br2j7x.png', title: 'Product Documentation', category: 'Resources' },
  { src: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073101/Integration-with-External-Systems.png_0_oa1yme.webp', title: 'System Integration', category: 'Architecture' },
  { src: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073101/Containers_wovn8n.png', title: 'Containers', category: 'Infrastructure' },
  { src: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073100/ML_models_gbyfpc.png', title: 'ML Models', category: 'AI/ML' },
  { src: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073100/openshift_ai_technical_overview.png_rzshrq.webp', title: 'Technical Overview', category: 'Architecture' },
  { src: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073100/choosing_web_frameworks_w8ngaa.webp', title: 'Web Frameworks', category: 'Development' },
  { src: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073100/App_Development_v9uega.png', title: 'App Development', category: 'Development' },
  { src: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073100/connect-your-local-database.png_sh8fef.webp', title: 'Database Connection', category: 'Infrastructure' },
  { src: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073100/Choose_iebuzf.png', title: 'Choose Your Path', category: 'Learning' },
];

export default function Showcase() {
  const { ref, inView } = useInView();

  return (
    <section className="relative section-spacing overflow-hidden bg-[#050505]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8" ref={ref as any}>
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12" style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}>
          <div className="section-badge mb-8">
            <span>What You&#39;ll Learn</span>
          </div>
          <h2 className="heading-lg text-[clamp(2rem,4vw,3.5rem)] text-white mb-6">
            Enterprise AI{' '}
            <span className="gradient-text-red">Ecosystem</span>
          </h2>
          <p className="body-lg max-w-2xl mx-auto">
            Master the complete Red Hat OpenShift AI stack — from containers to production ML models.
          </p>
        </div>

        {/* Scrolling Cards */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

          {/* Row 1 */}
          <div className="flex animate-scroll-showcase mb-5">
            {[...showcaseImages, ...showcaseImages].map((item, i) => (
              <div
                key={`row1-${i}`}
                className="group relative flex-shrink-0 mx-2.5 w-[240px] rounded-xl overflow-hidden border border-white/[0.06] bg-[#0A0A0A] hover:border-[#E10600]/20 transition-all duration-400 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={item.src} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md text-[8px] font-medium uppercase tracking-wider font-space bg-[#E10600]/15 text-[#E10600] border border-[#E10600]/20">
                    {item.category}
                  </div>
                </div>
                <div className="p-3.5">
                  <h3 className="text-white/80 font-medium text-[12px] font-sora group-hover:text-white transition-colors">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="flex animate-scroll-showcase-reverse">
            {[...showcaseImages.slice().reverse(), ...showcaseImages.slice().reverse()].map((item, i) => (
              <div
                key={`row2-${i}`}
                className="group relative flex-shrink-0 mx-2.5 w-[240px] rounded-xl overflow-hidden border border-white/[0.06] bg-[#0A0A0A] hover:border-[#E10600]/20 transition-all duration-400 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={item.src} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md text-[8px] font-medium uppercase tracking-wider font-space bg-[#E10600]/15 text-[#E10600] border border-[#E10600]/20">
                    {item.category}
                  </div>
                </div>
                <div className="p-3.5">
                  <h3 className="text-white/80 font-medium text-[12px] font-sora group-hover:text-white transition-colors">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
