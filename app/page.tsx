import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Trust from '@/components/Trust';
import About from '@/components/About';
import Services from '@/components/Services';
import CaseStudies from '@/components/CaseStudies';
import AISearch from '@/components/AISearch';
import Editorial from '@/components/Editorial';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Palit",
    "url": "https://ais-pre-2zqgq7wp2xy6z6ams2wu46-779488170990.asia-southeast1.run.app",
    "jobTitle": "Digital Growth Strategist & AI SEO Consultant",
    "worksFor": {
      "@type": "Organization",
      "name": "Palit Consulting"
    },
    "sameAs": [
      "https://linkedin.com/in/palit",
      "https://twitter.com/palit"
    ],
    "description": "Helping ambitious brands dominate Google, AI search, digital attention, and business growth through SEO, authority-building, storytelling, and growth systems."
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen bg-[#050505] overflow-hidden relative selection:bg-blue-500/30 selection:text-white flex flex-col">
        <Navbar />
        <Hero />
        <Trust />
        <About />
        <Services />
        <CaseStudies />
        <AISearch />
        <Editorial />
        <FinalCTA />
        <Footer />
      </main>
    </>
  );
}
