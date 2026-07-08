'use client';

import { useInView } from '@/hooks/useInView';

const technologies = [
  { name: 'Red Hat', image: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073116/Redhat_nbh5nw.png' },
  { name: 'OpenShift', image: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073115/Redhat_copy_lrjths.png' },
  { name: 'Python', image: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073115/Python_y7n3yd.png' },
  { name: 'Linux', image: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073114/Linux_vvi9ud.png' },
  { name: 'NVIDIA', image: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073114/Nvidia_evxjnp.png' },
  { name: 'Kubernetes', image: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073114/Kubernetes_nedp4a.png' },
  { name: 'Kubeflow', image: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073113/Kubeflow_mfgke0.png' },
  { name: 'Docker', image: 'https://res.cloudinary.com/dj5qsxew9/image/upload/v1783073113/Docker_f7h32w.png' },
];

export default function TrustedBy() {
  const { ref, inView } = useInView();

  return (
    <section id="trusted" className="relative py-16 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8" ref={ref as any}>
        <div style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.6s ease, transform 0.6s ease',
          textAlign: 'center',
          marginBottom: '48px',
        }}>
          <p className="text-white/25 text-[11px] tracking-[0.25em] uppercase font-space">Powered By Industry Leaders</p>
        </div>

        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

          <div className="flex animate-scroll">
            {[...technologies, ...technologies].map((tech, i) => (
              <div
                key={`${tech.name}-${i}`}
                className="group flex flex-col items-center gap-3 flex-shrink-0 mx-10"
              >
                <div className="w-14 h-14 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center group-hover:border-white/[0.12] group-hover:bg-white/[0.05] transition-all duration-300">
                  <img
                    src={tech.image}
                    alt={tech.name}
                    className="w-8 h-8 object-contain opacity-60 group-hover:opacity-90 transition-opacity duration-300"
                  />
                </div>
                <span className="text-white/20 text-[11px] tracking-wider font-space group-hover:text-white/40 transition-colors duration-300">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
