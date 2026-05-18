'use client';

import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 20 - 10,
        y: (e.clientY / window.innerHeight) * 20 - 10,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Atmospheric Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/10 rounded-full blur-[100px]"></div>
        <div className="absolute top-[20%] right-[10%] w-[1px] h-[60%] bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
        <motion.div
          className="absolute inset-0 opacity-20 z-20 pointer-events-none"
          animate={{ x: mousePosition.x * -2, y: mousePosition.y * -2 }}
          transition={{ type: 'spring', stiffness: 50, damping: 20 }}
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.05) 0%, transparent 60%)',
          }}
        />
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
      </div>

      <div className="relative z-40 max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-white/5 pb-20 pt-10">
        <div className="md:col-span-7 flex flex-col justify-center border-r md:pr-12 md:pl-0 pl-0 border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full w-max"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="text-[10px] uppercase tracking-widest text-blue-400 font-bold">
              AI-First Authority Active
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl font-bold leading-[0.9] tracking-tighter mb-6"
          >
            <span className="block">Building Brands</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40 font-serif italic pb-2">
              Google Can&apos;t Ignore.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg text-white/60 max-w-lg mb-8 leading-relaxed font-light"
          >
            Dominating search equity and AI visibility through architectural growth systems. Helping the world&apos;s most ambitious brands scale beyond organic benchmarks.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6"
          >
            <a
              href="#contact"
              className="px-8 py-4 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-gray-200 text-center transition-colors"
            >
              Explore Case Studies
            </a>
            <a
              href="#case-studies"
              className="px-8 py-4 border border-white/10 text-white text-xs font-bold uppercase tracking-widest hover:bg-white/5 text-center transition-colors"
            >
              Watch Showreel
            </a>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="md:col-span-5 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="p-8 border-b border-white/5 bg-white/[0.02] mb-8"
          >
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: '₹50Cr+', label: 'Revenue Impact' },
                { value: '100M+', label: 'Organic Impressions' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-3xl font-mono font-medium">{stat.value}</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.4 }}
            className="flex-grow p-8 flex flex-col justify-center gap-4 bg-white/[0.01]"
          >
            <h3 className="text-[11px] uppercase tracking-[0.3em] text-white/40 mb-2">Growth Architecture</h3>
            <div className="space-y-3">
              {[
                { title: 'Technical SEO & GEO', num: '01' },
                { title: 'AI-Search Optimization', num: '02' },
                { title: 'Personal Authority Building', num: '03' },
                { title: 'Fractional CMO Leadership', num: '04' },
              ].map((service, index) => (
                <div key={index} className="group p-4 bg-white/5 border border-white/5 hover:border-white/20 transition-all cursor-pointer flex justify-between items-center">
                  <span className="text-sm font-medium text-white/90">{service.title}</span>
                  <span className="text-white/20 text-xs font-mono">{service.num}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 animate-bounce"
      >
        <ChevronDown size={24} />
      </motion.div>
    </section>
  );
}
