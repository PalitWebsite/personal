'use client';

import { motion } from 'motion/react';
import { Network } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  o: number;
  dy: number;
  dur: number;
}

export default function AISearch() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate particles only on the client
    const newParticles = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      o: Math.random() * 0.5 + 0.1,
      dy: Math.random() * -200 - 50,
      dur: Math.random() * 10 + 10,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <section id="ai-search" className="py-40 relative bg-[#050505] overflow-hidden flex items-center min-h-[90vh] border-b border-white/5">
      {/* Background Neural Grid */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)]" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute w-1 h-1 bg-blue-400 rounded-full blur-[1px]"
            initial={{
              x: p.x,
              y: p.y,
              opacity: p.o,
            }}
            animate={{
              y: [null, p.dy],
              opacity: [null, 0, p.o],
            }}
            transition={{
              duration: p.dur,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      {/* Center Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-900/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-20 h-20 mb-10 rounded-full bg-white/[0.02] border border-white/10 backdrop-blur-xl flex items-center justify-center relative"
        >
          <div className="absolute inset-0 rounded-full border border-blue-500/30 animate-pulse" />
          <Network size={32} className="text-blue-400" strokeWidth={1.5} />
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-[0.9]"
        >
          <span className="text-white block mb-2">The Future of Search</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-white to-blue-200 font-serif italic pb-2 block">Belongs to Authority.</span>
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-white/60 font-light max-w-3xl leading-relaxed mb-16"
        >
          Traditional SEO is transforming. With Generative Engine Optimization (GEO), 
          LLMs like ChatGPT and Gemini prioritize true topical authority and contextual relevance over exact-match keywords.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid sm:grid-cols-3 gap-6 w-full max-w-4xl"
        >
          {[
            { tag: "LLM Visibility" },
            { tag: "Entity Optimization" },
            { tag: "Semantic Architecture" }
          ].map((item, i) => (
            <div key={i} className="py-6 px-4 border border-white/5 bg-white/[0.01] backdrop-blur-sm rounded-sm hover:border-white/20 transition-colors">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#F9FAF8]">{item.tag}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
