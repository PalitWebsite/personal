'use client';

export default function Footer() {
  return (
    <footer className="bg-[#050505] pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2">
            <span className="text-3xl font-bold text-[#F9FAF8] tracking-tighter mb-6 block flex items-center gap-2">
              <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm font-bold text-black text-xl">P</div>
              PALIT
            </span>
            <p className="text-white/60 font-light max-w-sm leading-relaxed">
              Global Digital Growth Strategist.<br/>
              Architecting authority, dominating AI search, and engineering digital growth for premium brands.
            </p>
          </div>
          
          <div>
            <h4 className="text-white/40 font-bold uppercase tracking-widest text-[10px] mb-6">Navigation</h4>
            <ul className="space-y-4">
              {['Services', 'Case Studies', 'AI Search', 'Blueprint', 'Insights'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-white/60 hover:text-white transition-colors text-sm font-light">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white/40 font-bold uppercase tracking-widest text-[10px] mb-6">Connect</h4>
            <ul className="space-y-4">
              {['LinkedIn', 'Twitter', 'YouTube', 'Instagram'].map(link => (
                <li key={link}>
                  <a href="#" className="text-white/60 hover:text-white transition-colors text-sm font-light flex items-center gap-2 group">
                    <span className="w-2 h-[1px] border border-white/20 group-hover:bg-white group-hover:border-white transition-colors" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-8 mt-12 gap-4">
          <p className="text-white/40 text-[10px] font-mono uppercase tracking-widest">
            © {new Date().getFullYear()} Palit. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/40 hover:text-white text-[10px] font-mono uppercase tracking-widest">Privacy</a>
            <a href="#" className="text-white/40 hover:text-white text-[10px] font-mono uppercase tracking-widest">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
