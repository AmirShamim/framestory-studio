'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Aperture,
  Menu,
  X,
  ArrowRight,
  Eye,
  Camera,
  Heart,
  Frame,
  Box,
  Video,
  Wand2,
  Film,
  Zap,
  Cloud,
  ArrowUpRight,
  CheckCircle2,
  Star,
  Clock,
  MapPin,
  Phone,
  MessageCircle
} from 'lucide-react';
import Image from 'next/image';

// --- Components ---

function AmbientBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#050510]">
      {/* Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.2)_0%,transparent_70%)] blur-[120px] animate-orb-drift" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.15)_0%,transparent_70%)] blur-[140px] animate-orb-drift" style={{ animationDelay: '-15s' }} />
      <div className="absolute top-[40%] left-[60%] w-[40vw] h-[40vw] rounded-full bg-[radial-gradient(circle,rgba(79,70,229,0.15)_0%,transparent_70%)] blur-[100px] animate-orb-drift" style={{ animationDelay: '-7s' }} />
      
      {/* Dot Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />
      
      {/* Noise */}
      <div className="absolute inset-0 bg-noise" />
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${scrolled ? 'backdrop-blur-xl bg-white/[0.04] border-b border-white/[0.06]' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Aperture className="w-6 h-6 text-violet-400" />
          <span className="font-jakarta font-bold text-xl text-white tracking-tight">FrameStory</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {['Services', 'Portfolio', 'Packages', 'Testimonials'].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
              {link}
            </a>
          ))}
        </div>

        <div className="hidden md:flex">
          <button className="h-10 px-5 rounded-full bg-white/[0.05] border border-white/[0.1] text-sm font-medium text-white hover:bg-white/[0.1] transition-colors">
            Book a Shoot
          </button>
        </div>

        <button className="md:hidden text-zinc-400 hover:text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 inset-x-0 glass-panel border-t-0 p-6 flex flex-col gap-4"
          >
            {['Services', 'Portfolio', 'Packages', 'Testimonials'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-lg font-medium text-zinc-300" onClick={() => setMobileMenuOpen(false)}>
                {link}
              </a>
            ))}
            <button className="mt-4 h-12 w-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500 text-white font-medium shadow-[0_0_20px_rgba(139,92,246,0.3)]">
              Book a Shoot
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 z-10 overflow-hidden">
      {/* Background Image & Gradient */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?auto=format&fit=crop&w=1600&q=80"
          alt="Photographer at golden hour"
          fill
          className="object-cover opacity-60"
          priority
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050510]/80 via-[#050510]/60 to-[#050510]" />
      </div>

      {/* Rotating Aperture */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 opacity-5 pointer-events-none">
        <Aperture className="w-[800px] h-[800px] text-white animate-slow-spin" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8"
        >
          <Camera className="w-4 h-4 text-violet-400" />
          <span className="text-xs font-semibold text-zinc-300 uppercase tracking-widest">500+ Stories Captured Across India</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-playfair italic font-bold text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[1.05] mb-6"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-400 text-glow">
            FrameStory Studio
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-jakarta text-2xl md:text-3xl font-medium text-zinc-300 mb-4"
        >
          Capturing Moments That Last Forever
        </motion.p>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-10"
        >
          Weddings · Portraits · Products · Events · Pre-Wedding
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-16"
        >
          <button className="h-14 px-8 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 text-white font-medium flex items-center gap-2 shadow-[0_0_30px_rgba(139,92,246,0.25)] hover:shadow-[0_0_40px_rgba(139,92,246,0.4)] transition-all">
            View Portfolio
            <Eye className="w-5 h-5" />
          </button>
          <button className="h-14 px-8 rounded-full glass-panel text-white font-medium flex items-center gap-2 hover:border-white/[0.15] hover:bg-white/[0.05] transition-all shadow-[0_0_30px_rgba(34,197,94,0.15)] hover:shadow-[0_0_40px_rgba(34,197,94,0.25)]">
            <MessageCircle className="w-5 h-5 text-green-400" />
            WhatsApp
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap justify-center gap-6 md:gap-12"
        >
          {['Same-Day Preview', '4K Cinematic', 'Drone Coverage', '500+ Shoots'].map((trust, i) => (
            <div key={i} className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-violet-400" />
              <span className="text-sm font-medium text-zinc-400">{trust}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const services = [
  { icon: Camera, title: 'Wedding Photography', desc: 'Every emotion, every detail, preserved forever.' },
  { icon: Heart, title: 'Pre-Wedding Shoots', desc: 'Romantic storytelling at stunning locations.' },
  { icon: Frame, title: 'Portrait Sessions', desc: 'Professional headshots and creative portraits.' },
  { icon: Box, title: 'Product Photography', desc: 'E-commerce ready, studio-lit product shots.' },
  { icon: Video, title: 'Event Coverage & Film', desc: 'Full event documentation with cinematic edits.' },
  { icon: Wand2, title: 'Photo & Video Editing', desc: 'Color grading, retouching, and highlight reels.' },
];

function Services() {
  return (
    <section id="services" className="relative z-10 py-28 md:py-36 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="font-jakarta text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Our Services</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto text-lg">Comprehensive visual solutions tailored to your unique story.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel glass-panel-hover p-8 rounded-2xl flex flex-col items-start"
          >
            <div className="w-12 h-12 rounded-xl bg-violet-500/[0.08] border border-violet-500/[0.12] flex items-center justify-center mb-6 shadow-[inset_0_0_12px_rgba(139,92,246,0.1)]">
              <service.icon className="w-6 h-6 text-violet-400" />
            </div>
            <h3 className="font-jakarta text-xl font-bold text-white mb-2">{service.title}</h3>
            <p className="text-zinc-400 leading-relaxed">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function BentoGrid() {
  return (
    <section className="relative z-10 py-28 md:py-36 max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 auto-rows-[240px]">
        {/* Large Card (spans 2 rows) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel glass-panel-hover p-8 md:p-12 rounded-3xl lg:row-span-2 flex flex-col justify-end relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent opacity-50" />
          <div className="relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-violet-500/[0.15] border border-violet-500/[0.2] flex items-center justify-center mb-8 shadow-[inset_0_0_20px_rgba(139,92,246,0.2)]">
              <Film className="w-7 h-7 text-violet-300" />
            </div>
            <h3 className="font-jakarta text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Cinematic Storytelling</h3>
            <p className="text-lg text-zinc-400 leading-relaxed max-w-md">
              We don&apos;t just take photos — we craft visual narratives that move people to tears.
            </p>
          </div>
        </motion.div>

        {/* Wide Card (spans 2 cols on mobile, 1 on desktop but wide content) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel glass-panel-hover p-8 rounded-3xl relative overflow-hidden flex flex-col justify-center"
        >
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-30 mask-image-linear-left">
            <Image 
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80" 
              alt="Camera Gear" 
              fill 
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050510] to-transparent" />
          </div>
          <div className="relative z-10 max-w-[60%]">
            <div className="w-12 h-12 rounded-xl bg-violet-500/[0.08] border border-violet-500/[0.12] flex items-center justify-center mb-4">
              <Aperture className="w-6 h-6 text-violet-400" />
            </div>
            <h3 className="font-jakarta text-2xl font-bold text-white mb-2">Pro-Grade Equipment</h3>
            <p className="text-zinc-400">Sony A7IV, DJI drones, gimbal rigs, and studio lighting for every shoot.</p>
          </div>
        </motion.div>

        {/* Regular Cards Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel glass-panel-hover p-8 rounded-3xl flex flex-col justify-center"
          >
            <div className="w-12 h-12 rounded-xl bg-violet-500/[0.08] border border-violet-500/[0.12] flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-violet-400" />
            </div>
            <h3 className="font-jakarta text-xl font-bold text-white mb-2">Same-Day Preview</h3>
            <p className="text-sm text-zinc-400">Get a curated highlight gallery within hours of your event.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel glass-panel-hover p-8 rounded-3xl flex flex-col justify-center"
          >
            <div className="w-12 h-12 rounded-xl bg-violet-500/[0.08] border border-violet-500/[0.12] flex items-center justify-center mb-4">
              <Cloud className="w-6 h-6 text-violet-400" />
            </div>
            <h3 className="font-jakarta text-xl font-bold text-white mb-2">Lifetime Cloud Storage</h3>
            <p className="text-sm text-zinc-400">Your memories stored securely forever with unlimited downloads.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const portfolioImages = [
  { src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80', alt: 'Wedding Ceremony', span: 'col-span-1 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80', alt: 'Couple Portrait', span: 'col-span-1 row-span-1' },
  { src: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80', alt: 'Product Flat-lay', span: 'col-span-1 row-span-1' },
  { src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80', alt: 'Corporate Event', span: 'col-span-1 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80', alt: 'Outdoor Portrait', span: 'col-span-1 row-span-1' },
  { src: 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&w=800&q=80', alt: 'Birthday', span: 'col-span-1 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80', alt: 'Family Shoot', span: 'col-span-1 row-span-1' },
  { src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80', alt: 'Engagement', span: 'col-span-1 row-span-1' },
];

function Portfolio() {
  return (
    <section id="portfolio" className="relative z-10 py-28 md:py-36 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="font-jakarta text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Stories We&apos;ve Told</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto text-lg">A glimpse into the moments we&apos;ve had the honor of capturing.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px]">
        {portfolioImages.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className={`relative rounded-2xl overflow-hidden group cursor-pointer ${img.span}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="flex items-center gap-2 text-white font-medium translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                View Gallery <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const packages = [
  {
    name: 'Essential',
    price: '$299',
    desc: 'Perfect for short sessions and simple needs.',
    features: ['4 hours coverage', '1 location', '100 edited photos', 'Digital delivery gallery'],
    popular: false,
  },
  {
    name: 'Premium',
    price: '$699',
    desc: 'Comprehensive coverage for your special day.',
    features: ['8 hours coverage', '2 locations', '300 edited photos', 'Premium photo album', 'Video highlights reel'],
    popular: true,
  },
  {
    name: 'Cinematic',
    price: '$1,299',
    desc: 'The ultimate storytelling experience.',
    features: ['Full day coverage', 'Unlimited locations', 'Drone coverage', '4K cinematic video', 'Same-day preview', 'Full cinematic film'],
    popular: false,
  }
];

function Pricing() {
  return (
    <section id="packages" className="relative z-10 py-28 md:py-36 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="font-jakarta text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Shoot Packages</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto text-lg">Transparent pricing for premium quality.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {packages.map((pkg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={`relative ${pkg.popular ? 'md:-translate-y-4' : ''}`}
          >
            <div className={`glass-panel p-8 rounded-3xl h-full ${pkg.popular ? 'border-violet-500/30 shadow-[0_0_40px_rgba(139,92,246,0.1)]' : ''}`}>
              <h3 className="font-jakarta text-2xl font-bold text-white mb-2">{pkg.name}</h3>
              <p className="text-zinc-400 text-sm mb-6 h-10">{pkg.desc}</p>
              <div className="mb-8">
                <span className="text-5xl font-bold text-white tracking-tight">{pkg.price}</span>
              </div>
              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
                    <span className="text-zinc-300">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full h-12 rounded-full font-medium transition-all ${pkg.popular ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]' : 'bg-white/[0.05] text-white hover:bg-white/[0.1] border border-white/[0.1]'}`}>
                Select Package
              </button>
            </div>
            {pkg.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-violet-500 to-purple-500 text-xs font-bold text-white uppercase tracking-wider shadow-[0_0_20px_rgba(139,92,246,0.4)] z-10">
                Most Popular
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function TrustStats() {
  const stats = [
    { icon: Star, value: '5.0/5', label: 'Google Rating' },
    { icon: Camera, value: '500+', label: 'Shoots Completed' },
    { icon: Clock, value: '10+', label: 'Years Experience' },
    { icon: Zap, value: '24h', label: 'Same-Day Preview' },
  ];

  return (
    <section className="relative z-10 py-12 max-w-7xl mx-auto px-6">
      <div className="glass-panel rounded-3xl p-8 md:p-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/[0.06]">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center px-4"
            >
              <div className="w-12 h-12 rounded-full bg-violet-500/[0.08] border border-violet-500/[0.12] flex items-center justify-center mb-4">
                <stat.icon className="w-5 h-5 text-violet-400" />
              </div>
              <div className="font-jakarta text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-zinc-400 font-medium uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    quote: "The team at FrameStory didn't just take photos; they captured the soul of our wedding. Every time I look at the album, I'm moved to tears.",
    name: "Priya & Rahul",
    role: "Wedding Clients",
    avatar: "https://i.pravatar.cc/150?img=47"
  },
  {
    quote: "Their pre-wedding shoot was incredibly creative. They made us feel so comfortable, and the cinematic video they produced was beyond our wildest dreams.",
    name: "Ananya S.",
    role: "Pre-Wedding Client",
    avatar: "https://i.pravatar.cc/150?img=43"
  },
  {
    quote: "Professional, punctual, and highly skilled. They handled our corporate event flawlessly and delivered the edited assets the very next day.",
    name: "Vikram Mehta",
    role: "Corporate Client",
    avatar: "https://i.pravatar.cc/150?img=11"
  }
];

function Testimonials() {
  return (
    <section id="testimonials" className="relative z-10 py-28 md:py-36 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="font-jakarta text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Client Love</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto text-lg">Don&apos;t just take our word for it.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel p-8 rounded-3xl flex flex-col"
          >
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, j) => (
                <Star key={j} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-zinc-300 italic mb-8 flex-grow text-lg leading-relaxed">&quot;{t.quote}&quot;</p>
            <div className="flex items-center gap-4">
              <Image src={t.avatar} alt={t.name} width={48} height={48} className="rounded-full" referrerPolicy="no-referrer" />
              <div>
                <div className="font-bold text-white">{t.name}</div>
                <div className="text-sm text-zinc-500">{t.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="relative z-10 py-28 max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-8 rounded-3xl flex flex-col items-center text-center group hover:border-green-500/30 transition-colors"
        >
          <div className="w-14 h-14 rounded-full bg-green-500/[0.08] border border-green-500/[0.12] flex items-center justify-center mb-6 group-hover:bg-green-500/[0.15] transition-colors">
            <MessageCircle className="w-6 h-6 text-green-400" />
          </div>
          <h3 className="font-jakarta text-xl font-bold text-white mb-2">WhatsApp Us</h3>
          <p className="text-zinc-400 mb-4">Fastest way to reach us.</p>
          <div className="flex items-center gap-2 text-sm">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-green-400 font-medium">Replies in ~15 mins</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass-panel p-8 rounded-3xl flex flex-col items-center text-center"
        >
          <div className="w-14 h-14 rounded-full bg-violet-500/[0.08] border border-violet-500/[0.12] flex items-center justify-center mb-6">
            <Phone className="w-6 h-6 text-violet-400" />
          </div>
          <h3 className="font-jakarta text-xl font-bold text-white mb-2">Call Studio</h3>
          <p className="text-zinc-400 mb-4">Mon-Sat, 10am - 7pm</p>
          <a href="tel:+919876543210" className="text-white font-medium hover:text-violet-400 transition-colors">+91 98765 43210</a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-8 rounded-3xl flex flex-col items-center text-center"
        >
          <div className="w-14 h-14 rounded-full bg-violet-500/[0.08] border border-violet-500/[0.12] flex items-center justify-center mb-6">
            <MapPin className="w-6 h-6 text-violet-400" />
          </div>
          <h3 className="font-jakarta text-xl font-bold text-white mb-2">Visit Us</h3>
          <p className="text-zinc-400 mb-4">Connaught Place, New Delhi</p>
          <span className="text-sm text-zinc-500">By appointment only</span>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-[#050510]/80 backdrop-blur-xl pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Aperture className="w-6 h-6 text-violet-400" />
              <span className="font-jakarta font-bold text-xl text-white tracking-tight">FrameStory</span>
            </div>
            <p className="text-zinc-400 max-w-xs">
              Crafting visual narratives that move people to tears. Premium photography and videography based in New Delhi.
            </p>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold mb-2">Quick Links</h4>
            {['Services', 'Portfolio', 'Packages', 'Testimonials'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-zinc-400 hover:text-white transition-colors w-fit">
                {link}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold mb-2">Connect</h4>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors w-fit">Instagram</a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors w-fit">Facebook</a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors w-fit">YouTube</a>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <p>© {new Date().getFullYear()} FrameStory Studio. All rights reserved.</p>
          <p>Website by WebCraft Studio</p>
        </div>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen bg-[#050510] text-zinc-400 selection:bg-violet-500/30 selection:text-violet-200">
      <AmbientBackground />
      <Navbar />
      <Hero />
      <Services />
      <BentoGrid />
      <Portfolio />
      <Pricing />
      <TrustStats />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
