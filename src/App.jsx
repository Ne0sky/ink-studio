import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Menu, X, Instagram, Mail, MapPin, ChevronDown } from 'lucide-react';

// --- DATA ---
const galleryImages = [
  "https://images.unsplash.com/photo-1598371838848-d31c337424cc?w=800&q=80",
  "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?w=800&q=80",
  "https://images.unsplash.com/photo-1562962230-16bc46364924?w=800&q=80",
  "https://images.unsplash.com/photo-1590246294702-036f88f01756?w=800&q=80",
  "https://images.unsplash.com/photo-1542157585-ef208f65aaf2?w=800&q=80",
  "https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?w=800&q=80",
];

const artists = [
  { name: "Alex 'Viper' Chen", style: "Realism / Black & Grey", img: "https://images.unsplash.com/photo-1585110396000-c92857475140?w=400&q=80" },
  { name: "Sarah 'Needles'", style: "Fine Line / Floral", img: "https://images.unsplash.com/photo-1525186402429-b4ff38bedec6?w=400&q=80" },
  { name: "Marcus Grave", style: "Traditional / Old School", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80" },
];

export default function App() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]); // Parallax effect

  const scrollTo = (id) => {
    setIsNavOpen(false);
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-neutral-950 font-sans text-neutral-200">
      
      {/* 🌑 Texture Overlay */}
      <div className="noise-overlay"></div>

      {/* 🧭 Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-neutral-950/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-black tracking-tighter text-white uppercase">
            Ink <span className="text-yellow-600">Studio</span>
          </div>
          
          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8 font-bold text-sm tracking-widest uppercase">
            <button onClick={() => scrollTo('hero')} className="hover:text-yellow-600 transition">Home</button>
            <button onClick={() => scrollTo('gallery')} className="hover:text-yellow-600 transition">Work</button>
            <button onClick={() => scrollTo('artists')} className="hover:text-yellow-600 transition">Artists</button>
            <button onClick={() => scrollTo('booking')} className="bg-white text-black px-4 py-2 hover:bg-yellow-600 transition">Book Now</button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsNavOpen(!isNavOpen)}>
            {isNavOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isNavOpen && (
          <div className="absolute top-full left-0 w-full bg-neutral-900 border-b border-white/10 p-6 flex flex-col space-y-4 text-center">
            <button onClick={() => scrollTo('gallery')} className="text-xl font-bold uppercase">Work</button>
            <button onClick={() => scrollTo('artists')} className="text-xl font-bold uppercase">Artists</button>
            <button onClick={() => scrollTo('booking')} className="text-xl font-bold uppercase text-yellow-600">Book Now</button>
          </div>
        )}
      </nav>

      {/* ⚔️ HERO SECTION (Revamped) */}
      <header id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Parallax Background */}
        <motion.div 
          style={{ y: y1 }}
          className="absolute inset-0 z-0"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-60"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=1920&auto=format&fit=crop")' }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-transparent"></div>
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-yellow-600 font-bold tracking-[0.3em] text-sm md:text-lg mb-4 uppercase">
              Established 2024 • Bengaluru
            </h2>
            <h1 className="text-6xl md:text-9xl font-black text-white uppercase leading-[0.9] tracking-tighter mix-blend-overlay">
              Permanent<br/>Markings
            </h1>
            <p className="mt-8 text-xl text-neutral-400 max-w-lg mx-auto leading-relaxed">
              We don't just tattoo. We create living art on your skin. 
              Specializing in fine-line, realism, and dark work.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-12 flex flex-col items-center gap-4"
          >
            <button onClick={() => scrollTo('booking')} className="group relative px-8 py-4 bg-white text-black font-black uppercase tracking-widest hover:bg-yellow-600 transition-all duration-300">
              Start Your Project
              <div className="absolute inset-0 border border-white translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform pointer-events-none border-opacity-30"></div>
            </button>
            <ChevronDown className="animate-bounce mt-8 text-neutral-500" />
          </motion.div>
        </div>
      </header>

      {/* 🖼️ GALLERY SECTION */}
      <section id="gallery" className="py-24 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-white/10 pb-8">
          <div>
            <h3 className="text-yellow-600 tracking-widest uppercase font-bold text-sm mb-2">Our Portfolio</h3>
            <h2 className="text-4xl md:text-6xl font-black uppercase text-white">Selected Works</h2>
          </div>
          <button className="hidden md:block text-neutral-400 hover:text-white transition uppercase text-sm tracking-widest">View All on Instagram ↗</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {galleryImages.map((src, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative aspect-square group overflow-hidden bg-neutral-900 cursor-pointer"
            >
              <img src={src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" alt="Tattoo work" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white border border-white px-6 py-2 uppercase tracking-widest text-sm">View</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 👨‍🎨 ARTISTS SECTION */}
      <section id="artists" className="py-24 bg-neutral-900 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-6xl font-black uppercase text-white text-center mb-16">The Artists</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {artists.map((artist, i) => (
              <motion.div 
                key={i}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="overflow-hidden mb-4 aspect-[3/4]">
                  <img src={artist.img} alt={artist.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 saturate-0 group-hover:saturate-100" />
                </div>
                <h3 className="text-2xl font-bold text-white uppercase">{artist.name}</h3>
                <p className="text-yellow-600 font-mono text-sm mt-1">{artist.style}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 📅 BOOKING SECTION */}
      <section id="booking" className="py-24 px-4 relative overflow-hidden">
        {/* Decorative Background Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-white/[0.02] pointer-events-none whitespace-nowrap">
          BOOK NOW
        </div>

        <div className="max-w-2xl mx-auto relative z-10 bg-neutral-900/80 backdrop-blur border border-white/10 p-8 md:p-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-black uppercase text-white mb-4">Book Appointment</h2>
            <p className="text-neutral-400">Deposits are required to secure your date.</p>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-neutral-500">Name</label>
                <input type="text" className="w-full bg-black border border-neutral-800 p-4 text-white focus:border-yellow-600 outline-none transition-colors" placeholder="Your Name" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-neutral-500">Email</label>
                <input type="email" className="w-full bg-black border border-neutral-800 p-4 text-white focus:border-yellow-600 outline-none transition-colors" placeholder="email@address.com" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-neutral-500">Tattoo Concept</label>
              <textarea rows="4" className="w-full bg-black border border-neutral-800 p-4 text-white focus:border-yellow-600 outline-none transition-colors" placeholder="Describe placement, size, and style..."></textarea>
            </div>

            <button type="submit" className="w-full bg-yellow-600 text-black font-black uppercase py-4 tracking-widest hover:bg-white transition-colors">
              Submit Request
            </button>
          </form>
        </div>
      </section>

      {/* 🦶 FOOTER */}
      <footer className="bg-black py-12 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-black tracking-tighter uppercase">Ink Studio</div>
          
          <div className="flex gap-6 text-neutral-400">
            <a href="#" className="hover:text-white"><Instagram /></a>
            <a href="#" className="hover:text-white"><Mail /></a>
            <a href="#" className="hover:text-white"><MapPin /></a>
          </div>

          <div className="text-neutral-600 text-sm">
            © 2025 Ink Studio. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}