'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const cases = [
  {
    client: "Global SaaS Enterprise",
    category: "AI SEO & GEO",
    metric1: "200%",
    metric1Label: "Organic Growth",
    metric2: "₹100Cr",
    metric2Label: "Pipeline Gen",
    image: "https://picsum.photos/seed/case1/1200/800",
  },
  {
    client: "Luxury D2C Brand",
    category: "Fractional CMO",
    metric1: "5M+",
    metric1Label: "Impressions",
    metric2: "300%",
    metric2Label: "Engagement Rate",
    image: "https://picsum.photos/seed/case2/1200/800",
  }
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-32 bg-[#050505] relative px-6 md:px-12 border-b border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 text-[#F9FAF8]">Engineering Success</h2>
            <p className="text-white/60 text-lg max-w-xl font-light">
              Real-world impact mapped through rigorous data, systemic execution, and creative authority.
            </p>
          </motion.div>
          
          <motion.a 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="#all-cases" 
            className="flex items-center gap-2 text-[11px] uppercase tracking-widest font-bold border-b border-white/20 pb-1 hover:border-white transition-colors"
          >
            All Case Studies
          </motion.a>
        </div>

        <div className="space-y-32">
          {cases.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="grid lg:grid-cols-12 gap-0 items-center group border border-white/5 bg-white/[0.01]"
            >
              {/* Image side */}
              <div className={`lg:col-span-7 relative aspect-[16/10] overflow-hidden ${index % 2 !== 0 ? 'lg:order-2 border-l border-white/5' : 'border-r border-white/5'}`}>
                <div className="absolute inset-0 bg-blue-900/10 z-10 group-hover:bg-transparent transition-colors duration-700 pointer-events-none" />
                <Image
                  src={item.image}
                  alt={item.client}
                  fill
                  className="object-cover scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Content side */}
              <div className={`lg:col-span-5 flex flex-col justify-center p-12 ${index % 2 !== 0 ? 'lg:order-1' : ''}`}>
                <div className="mb-6">
                  <span className="text-blue-400 text-[10px] font-bold tracking-widest uppercase mb-4 block">
                    {item.category}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-bold tracking-tighter text-[#F9FAF8] mb-8 leading-tight">
                    {item.client}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-8 mb-10 border-t border-white/5 pt-8">
                  <div>
                    <p className="text-4xl font-mono font-medium text-white mb-2">{item.metric1}</p>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest">{item.metric1Label}</p>
                  </div>
                  <div>
                    <p className="text-4xl font-mono font-medium text-white mb-2">{item.metric2}</p>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest">{item.metric2Label}</p>
                  </div>
                </div>

                <a href="#study" className="inline-flex items-center justify-between px-6 py-4 border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all text-xs uppercase tracking-widest font-bold w-full sm:w-auto overflow-hidden">
                  Read Case Study
                  <ArrowUpRight className="w-4 h-4 ml-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
