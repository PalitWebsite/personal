'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const articles = [
  {
    title: "The Shift from SEO to GEO: Winning in ChatGPT Answers",
    category: "AI Search",
    date: "OCT 2023",
    image: "https://picsum.photos/seed/article1/800/600"
  },
  {
    title: "Why Most Personal Brands Fail at Generating Real Enterprise Trust",
    category: "Authority Marketing",
    date: "SEP 2023",
    image: "https://picsum.photos/seed/article2/800/600"
  },
  {
    title: "Architecting a Semantic Web Presence for Global Brands",
    category: "Technical SEO",
    date: "AUG 2023",
    image: "https://picsum.photos/seed/article3/800/600"
  }
];

export default function Editorial() {
  return (
    <section className="py-32 bg-[#050505] relative px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between border-b border-white/5 pb-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 md:mb-0 border-l border-white/10 pl-4 md:pl-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 text-[#F9FAF8]">Editorial & Insights</h2>
            <p className="text-white/60 text-lg max-w-xl font-light">
              Deep-dives into advanced growth systems, algorithmic shifts, and authority architecture.
            </p>
          </motion.div>

          <motion.a 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="#journal" 
            className="flex items-center gap-2 text-[11px] uppercase tracking-widest font-bold hover:text-white/80 transition-colors group text-white"
          >
            View All Journals
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.article 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden mb-6 bg-white/5 border border-white/5">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover scale-100 group-hover:scale-105 transition-transform duration-700 ease-out opacity-80 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">{article.category}</span>
                <span className="w-1 h-1 rounded-full bg-white/20" />
                <span className="text-[10px] font-mono text-white/40">{article.date}</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold tracking-wide text-[#F9FAF8] group-hover:text-white/80 transition-colors line-clamp-2 leading-snug">
                {article.title}
              </h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
