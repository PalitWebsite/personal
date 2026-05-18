'use client';

import { motion } from 'motion/react';
import { Search, BrainCircuit, LineChart, Briefcase, PlaySquare, PenTool, LayoutGrid } from 'lucide-react';

const services = [
  {
    title: "AI SEO / GEO Optimization",
    description: "Dominating Generative Engine Optimization (GEO) to secure brand visibility in ChatGPT, Gemini, and AI overviews.",
    icon: <BrainCircuit size={28} strokeWidth={1} />,
  },
  {
    title: "SEO Consulting",
    description: "Enterprise-grade technical SEO, semantic architecture, and holistic organic growth strategies.",
    icon: <Search size={28} strokeWidth={1} />,
  },
  {
    title: "Fractional CMO",
    description: "High-level strategic leadership aligning marketing efforts with business objectives and P&L.",
    icon: <Briefcase size={28} strokeWidth={1} />,
  },
  {
    title: "Personal Branding",
    description: "Architecting elite authority for founders and C-Suite, turning personal names into bankable brand equity.",
    icon: <LayoutGrid size={28} strokeWidth={1} />,
  },
  {
    title: "Authority Building",
    description: "Establishing EEAT (Experience, Expertise, Authoritativeness, Trustworthiness) at scale.",
    icon: <LineChart size={28} strokeWidth={1} />,
  },
  {
    title: "Corporate Film Marketing",
    description: "Cinematic brand storytelling designed to convert enterprise clients and build institutional trust.",
    icon: <PlaySquare size={28} strokeWidth={1} />,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-[#050505] relative px-6 md:px-12 border-b border-white/5">
      <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 pl-4 md:pl-8 border-l border-white/10"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 text-[#F9FAF8]">Architecting Growth</h2>
          <p className="text-white/60 text-lg max-w-2xl font-light">
            Luxury authority-building frameworks and advanced digital systems engineered for market dominance.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border border-white/5">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-10 flex flex-col bg-white/[0.01] border-b border-r border-white/5 hover:bg-white/[0.03] transition-all duration-500 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="mb-6 text-white/50 group-hover:text-white transition-all duration-500 origin-left">
                {service.icon}
              </div>
              
              <h3 className="text-lg font-bold tracking-wide mb-4 text-[#F9FAF8] relative z-10">{service.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed font-light relative z-10 group-hover:text-white/80 transition-colors duration-500">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
