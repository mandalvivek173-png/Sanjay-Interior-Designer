import { Helmet, HelmetProvider } from 'react-helmet-async';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageSquare, Menu, X, ArrowUpRight, Instagram, Facebook, MapPin, CheckCircle2, LayoutDashboard, Square, Heart, Layout, Wrench, Shield, Box, Star, Zap, Clock, ArrowLeft, Maximize2, ExternalLink } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { cn } from './lib/utils';

// --- COMPONENTS ---

const SEO = ({ title, description, path }: { title: string, description: string, path: string }) => {
  const url = `https://sanjay-interiors.in${path}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Sanjay Interior Designer",
    "image": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6",
    "@id": "https://sanjay-interiors.in",
    "url": "https://sanjay-interiors.in",
    "telephone": "+917004487426",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "114A, National Highway, Pandardih, Sihodih",
      "addressLocality": "Giridih",
      "postalCode": "815302",
      "addressRegion": "JH",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 24.1868,
      "longitude": 86.3023
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "20:00"
    },
    "sameAs": [
      "https://www.instagram.com/sanjay_interior18/",
      "https://jsdl.in/DT-99KVDWKTXDQ"
    ]
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Blogs', path: '/blogs' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex flex-col">
            <span className="text-2xl font-serif font-bold tracking-tight text-luxury-black">Sanjay</span>
            <span className="text-[10px] uppercase tracking-[0.2em] -mt-1 text-gold font-bold">Interior Designer</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-gold",
                  pathname === link.path ? "text-gold" : "text-luxury-black"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <a href="tel:7004487426" className="bg-luxury-black text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gold transition-colors duration-300">
              Get Estimate
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-luxury-black" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-gray-100 pb-6 px-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block py-4 text-lg font-medium border-b border-gray-50 text-luxury-black last:border-0"
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-6 flex flex-col space-y-4">
               <a href="tel:7004487426" className="w-full text-center bg-luxury-black text-white py-4 rounded-xl font-bold">
                 Call Now
               </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const StickyButtons = () => (
  <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center space-x-3 w-[90%] max-w-md md:hidden">
    <a href="tel:7004487426" className="flex-1 bg-luxury-black text-white flex items-center justify-center space-x-2 py-4 rounded-full shadow-2xl border border-white/10">
      <Phone size={18} />
      <span className="font-bold text-sm">Call Now</span>
    </a>
    <a 
      href="https://wa.me/917004487426?text=Hello%2C%20I%20want%20interior%20design%20service%20in%20Giridih." 
      target="_blank"
      rel="noopener noreferrer"
      className="flex-1 bg-[#25D366] text-white flex items-center justify-center space-x-2 py-4 rounded-full shadow-2xl animate-whatsapp-pulse"
    >
      <MessageSquare size={18} fill="white" />
      <span className="font-bold text-sm">WhatsApp</span>
    </a>
  </div>
);

// Desktop Sticky Bar (Subtle)
const DesktopStickyContacts = () => (
  <div className="hidden md:flex fixed bottom-8 right-8 z-40 flex-col space-y-4">
    <a 
      href="https://www.instagram.com/sanjay_interior18/" 
      target="_blank" 
      rel="noopener noreferrer"
      className="bg-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all text-[#E4405F] border border-pink-50 group relative"
    >
      <Instagram size={28} />
      <span className="absolute right-full mr-4 bg-luxury-black text-white px-4 py-2 rounded-lg text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none uppercase tracking-widest shadow-xl">
        Instagram
      </span>
    </a>
    <a 
      href="https://jsdl.in/DT-99KVDWKTXDQ" 
      target="_blank" 
      rel="noopener noreferrer"
      className="bg-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all text-[#0076fe] border border-blue-50 group relative"
    >
      <div className="font-bold text-lg leading-none border-2 border-current rounded px-1">JD</div>
      <span className="absolute right-full mr-4 bg-luxury-black text-white px-4 py-2 rounded-lg text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none uppercase tracking-widest shadow-xl">
        Justdial
      </span>
    </a>
    <a 
      href="https://wa.me/917004487426?text=Hello%2C%20I%20want%20interior%20design%20service%20in%20Giridih." 
      target="_blank" 
      rel="noopener noreferrer"
      className="bg-[#25D366] p-4 rounded-full shadow-2xl hover:scale-110 transition-all text-white group relative animate-whatsapp-pulse"
    >
      <MessageSquare size={28} fill="white" />
      <span className="absolute right-full mr-4 bg-luxury-black text-white px-4 py-2 rounded-lg text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none uppercase tracking-widest shadow-xl">
        WhatsApp Us
      </span>
    </a>
    <a href="tel:7004487426" className="bg-luxury-black p-4 rounded-full shadow-2xl hover:scale-110 transition-all text-white group relative">
      <Phone size={28} />
      <span className="absolute right-full mr-4 bg-luxury-black text-white px-4 py-2 rounded-lg text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none uppercase tracking-widest shadow-xl">
        Call Now
      </span>
    </a>
  </div>
);

const SocialConnect = () => (
  <section className="py-24 bg-luxury-cream overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-gold font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Connect With Us</span>
        <h2 className="text-4xl md:text-5xl font-serif text-luxury-black mb-6">Join Our <span className="text-gold italic">Community</span></h2>
        <p className="text-gray-500 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
          Follow our latest interior design projects, behind-the-scenes updates, and business milestones on our social platforms.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Instagram Card */}
          <a 
            href="https://www.instagram.com/sanjay_interior18/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group bg-white p-10 rounded-[3rem] shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-50 flex flex-col items-center"
          >
            <div className="w-20 h-20 bg-pink-50 rounded-[2rem] flex items-center justify-center text-pink-600 mb-6 group-hover:scale-110 transition-transform duration-500">
               <Instagram size={36} />
            </div>
            <h3 className="text-2xl font-serif font-bold text-luxury-black mb-2 text-center">Follow on Instagram</h3>
            <p className="text-gray-400 text-sm mb-6 text-center">See our latest transformations & reels</p>
            <span className="text-gold font-bold text-sm uppercase tracking-widest group-hover:translate-x-2 transition-transform inline-flex items-center">
               Follow Us <ArrowUpRight className="ml-2" size={16} />
            </span>
          </a>

          {/* Justdial Card */}
          <a 
            href="https://jsdl.in/DT-99KVDWKTXDQ" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group bg-white p-10 rounded-[3rem] shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-50 flex flex-col items-center"
          >
            <div className="w-20 h-20 bg-blue-50 rounded-[2rem] flex items-center justify-center text-[#0076fe] mb-6 group-hover:scale-110 transition-transform duration-500 font-bold text-3xl">
               JD
            </div>
            <h3 className="text-2xl font-serif font-bold text-luxury-black mb-2 text-center">View on Justdial</h3>
            <p className="text-gray-400 text-sm mb-6 text-center">Check our verified business ratings</p>
            <span className="text-gold font-bold text-sm uppercase tracking-widest group-hover:translate-x-2 transition-transform inline-flex items-center">
               View Profile <ArrowUpRight className="ml-2" size={16} />
            </span>
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-luxury-black text-white pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex flex-col mb-6">
            <span className="text-3xl font-serif font-bold tracking-tight">Sanjay</span>
            <span className="text-[12px] uppercase tracking-[0.2em] -mt-1 text-gold font-bold">Interior Designer</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Transforming spaces with elegance and functionality in Giridih. Your dream home, our expertise.
          </p>
          <div className="flex space-x-6">
            <a href="https://www.instagram.com/sanjay_interior18/" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-full text-white hover:text-white hover:bg-[#E4405F] transition-all">
              <Instagram size={20} />
            </a>
            <a href="https://jsdl.in/DT-99KVDWKTXDQ" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-full text-white hover:text-white hover:bg-[#0076fe] transition-all flex items-center justify-center font-bold text-xs">
              JD
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="text-lg font-serif font-bold mb-6">Services</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><Link to="/modular-kitchen-giridih" className="hover:text-gold transition-colors">Modular Kitchen</Link></li>
            <li><Link to="/false-ceiling-giridih" className="hover:text-gold transition-colors">False Ceiling</Link></li>
            <li><Link to="/bedroom-interior-design-giridih" className="hover:text-gold transition-colors">Bedroom Design</Link></li>
            <li><Link to="/living-room-design-giridih" className="hover:text-gold transition-colors">Living Room</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-serif font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><Link to="/portfolio" className="hover:text-gold transition-colors">Our Portfolio</Link></li>
            <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
            <li><Link to="/blogs" className="hover:text-gold transition-colors">Blogs</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-serif font-bold mb-6">Service Areas</h4>
          <p className="text-gray-400 text-sm mb-4 flex items-start">
            <MapPin size={16} className="text-gold mr-2 mt-1 shrink-0" />
            Giridih, Sihodih, Dhanbad, Madhupur, Bokaro
          </p>
          <p className="text-gray-400 text-sm flex items-start">
            <Phone size={16} className="text-gold mr-2 mt-1 shrink-0" />
            +91 7004487426
          </p>
        </div>
      </div>
      <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <p>© 2026 Sanjay Interior Designer. All rights reserved.</p>
        <p className="mt-4 md:mt-0 italic">Best Interior Designer in Giridih</p>
      </div>
    </div>
  </footer>
);

// --- PAGES ---

// --- PAGES ---

const HomePage = () => (
  <main className="pt-20">
    <SEO 
      title="Best Interior Designer in Giridih | Modular Kitchen & Home Interior"
      description="Sanjay Interior Designer provides modern home interior, modular kitchen, false ceiling, wardrobe and office interior services in Giridih, Jharkhand."
      path="/"
    />
    
    {/* HERO SECTION */}
    <section className="relative h-[85vh] flex items-center overflow-hidden">
       <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000" 
            alt="Modern Luxury Interior Giridih" 
            className="w-full h-full object-cover brightness-[0.7]"
            referrerPolicy="no-referrer"
          />
       </div>
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
         <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="max-w-2xl text-white"
         >
           <h4 className="text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4">Interior Excellence</h4>
           <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6">
             Best Interior Designer in <span className="text-gold">Giridih</span>
           </h1>
           <p className="text-lg md:text-xl text-gray-200 mb-10 font-light leading-relaxed">
             Modern Home Interior, Modular Kitchen, False Ceiling & Complete Interior Solutions for your dream home.
           </p>
           <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
             <a href="tel:7004487426" className="bg-gold text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-luxury-black transition-all text-center flex items-center justify-center">
               Call Now <ArrowUpRight className="ml-2" size={18} />
             </a>
             <Link to="/portfolio" className="border-2 border-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-luxury-black transition-all text-center">
               View Portfolio
             </Link>
           </div>
         </motion.div>
       </div>
    </section>

    {/* SERVICES PREVIEW */}
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Our Services</h2>
          <div className="h-1 w-20 bg-gold mx-auto mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto">Providing complete luxury interior solutions in Giridih and surrounding areas.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Modular Kitchen', img: 'https://i.ibb.co/C59RDH6Y/Modular-Kitchen.png', slug: '/modular-kitchen-giridih' },
            { title: 'False Ceiling', img: 'https://i.ibb.co/ns38s7vy/False-Ceiling.png', slug: '/false-ceiling-giridih' },
            { title: 'Bedroom Interior', img: 'https://i.ibb.co/j9PzGx7v/Wardrobe-Design.png', slug: '/bedroom-interior-design-giridih' },
          ].map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-luxury-black"
            >
              <img 
                src={service.img} 
                alt={service.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-85 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-8">
                <h3 className="text-2xl text-white font-serif mb-4">{service.title}</h3>
                <Link to={service.slug} className="text-gold flex items-center font-bold text-sm tracking-widest uppercase">
                  View Service <ArrowUpRight className="ml-2" size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* WHY CHOOSE US / ABOUT SECTION */}
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Asymmetrical Image Grid */}
          <div className="relative order-2 lg:order-1">
            <div className="grid grid-cols-12 gap-4">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="col-span-7 rounded-[2.5rem] overflow-hidden shadow-2xl h-80 md:h-[450px]"
              >
                <img 
                  src="https://i.ibb.co/C59RDH6Y/Modular-Kitchen.png" 
                  alt="Expert Modular Kitchen Design Giridih" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="col-span-5 rounded-[2.5rem] overflow-hidden shadow-2xl h-64 md:h-80 mt-12"
              >
                <img 
                  src="https://i.ibb.co/j9PzGx7v/Wardrobe-Design.png" 
                  alt="Premium Wardrobe Design Giridih" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                  referrerPolicy="no-referrer" 
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="col-span-6 col-start-4 -mt-16 md:-mt-24 rounded-[2.5rem] overflow-hidden shadow-2xl h-48 md:h-64 border-8 border-white"
              >
                <img 
                  src="https://i.ibb.co/ns38s7vy/False-Ceiling.png" 
                  alt="Modern False Ceiling Design Jharkhand" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                  referrerPolicy="no-referrer" 
                />
              </motion.div>
            </div>

            {/* Experience Card - Glassmorphism */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/50 text-center min-w-[200px]"
            >
              <div className="text-4xl font-serif font-bold text-gold mb-1">5+</div>
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-luxury-black">Years Experience</div>
              <div className="h-px w-8 bg-gold mx-auto my-3 opacity-30"></div>
              <div className="text-xl font-serif text-luxury-black">100+ Projects</div>
            </motion.div>
          </div>

          {/* Content Section */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold font-bold uppercase tracking-[0.2em] text-xs mb-4 block">About Sanjay Interior Designer</span>
              <h2 className="text-4xl md:text-5xl font-serif text-luxury-black mb-6 leading-tight">
                Expert Interior Design in <span className="text-gold italic">Giridih</span>
              </h2>
              <p className="text-gray-700 text-lg mb-10 leading-relaxed font-sans">
                Creating modern, functional and elegant spaces with premium craftsmanship and personalized interior solutions for homeowners in Giridih.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                {[
                  { title: 'Modern Design Trends', icon: Star },
                  { title: 'Timely Delivery', icon: Clock },
                  { title: 'Skilled Craftsmanship', icon: Wrench },
                  { title: 'Premium Materials', icon: Shield },
                  { title: 'Customer Satisfaction', icon: Heart },
                  { title: 'Transparent Pricing', icon: Zap },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3 group">
                    <div className="bg-luxury-cream p-3 rounded-xl group-hover:bg-gold group-hover:text-white transition-colors duration-300">
                      <item.icon size={18} className="text-gold group-hover:text-white transition-colors" />
                    </div>
                    <span className="text-sm font-bold text-luxury-black tracking-tight">{item.title}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 pt-4">
                <a 
                  href="https://wa.me/917004487426?text=Hello%2C%20I%20want%20interior%20design%20service%20in%20Giridih." 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-luxury-black text-white px-10 py-5 rounded-full font-bold shadow-xl hover:bg-gold transition-all duration-300 transform hover:-translate-y-1 text-center"
                >
                  Get Free Consultation
                </a>
                <Link 
                  to="/portfolio" 
                  className="border-2 border-gray-100 text-luxury-black px-10 py-5 rounded-full font-bold hover:border-gold hover:text-gold transition-all duration-300 text-center"
                >
                  View Portfolio
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>

    {/* SOCIAL CONNECT */}
    <SocialConnect />

    {/* CTA */}
    <section className="py-20 bg-gold">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-white mb-8">Ready to transform your home?</h2>
        <p className="text-white/80 mb-10 text-lg">Contact the best interior designer in Giridih for a free budget estimate.</p>
        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
           <a href="tel:7004487426" className="bg-white text-gold px-12 py-5 rounded-full font-bold text-xl shadow-xl hover:scale-105 transition-transform">
             Call: 7004487426
           </a>
           <a 
             href="https://wa.me/917004487426?text=Hello%2C%20I%20want%20interior%20design%20service%20in%20Giridih." 
             target="_blank"
             rel="noopener noreferrer"
             className="bg-luxury-black text-white px-12 py-5 rounded-full font-bold text-xl shadow-xl hover:scale-105 transition-transform"
           >
             WhatsApp Us
           </a>
        </div>
      </div>
    </section>
  </main>
);

const AboutPage = () => (
  <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto min-h-screen">
    <SEO title="About Us | Sanjay Interior Designer Giridih" description="Learn about the best interior designer in Giridih. Our story and commitment to quality." path="/about" />
    <Link to="/" className="inline-flex items-center text-gold font-bold mb-8 hover:translate-x-[-4px] transition-transform">
      <ArrowLeft size={16} className="mr-2" /> Back to Home
    </Link>
    <h1 className="text-5xl font-serif mb-12">About <span className="text-gold">Us</span></h1>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
       <div>
         <p className="text-lg text-gray-600 mb-6 leading-relaxed">
           Sanjay Interior Designer is a premier design firm located in the heart of Giridih, Jharkhand. With a passion for creating beautiful, functional spaces, we have transformed countless homes and offices across the region.
         </p>
         <p className="text-lg text-gray-600 mb-6 leading-relaxed">
           Our team specializes in modular kitchens, false ceilings, and complete home interiors tailored to our clients' unique tastes and budgets.
         </p>
         <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm mt-10">
           <h3 className="text-xl font-bold mb-4">Our Mission</h3>
           <p className="text-gray-500 italic">"To brind world-class interior design solutions to Giridih at affordable prices without compromising on luxury."</p>
         </div>
       </div>
       <div>
         <img src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&q=80&w=800" alt="Office" className="rounded-3xl shadow-2xl" referrerPolicy="no-referrer" />
       </div>
    </div>
  </div>
);

const NotFoundPage = () => (
  <div className="pt-32 pb-20 px-4 text-center min-h-[70vh] flex flex-col justify-center">
    <h1 className="text-7xl font-serif text-gold mb-4">404</h1>
    <h2 className="text-2xl mb-8">Page Not Found</h2>
    <Link to="/" className="text-gold font-bold underline">Go Back Home</Link>
  </div>
);

const ServiceCard = ({ title, description, icon: Icon, image, slug }: { title: string, description: string, icon: any, image: string, slug: string, key?: any }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col h-full group"
  >
    <div className="relative h-64 overflow-hidden">
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md p-3 rounded-2xl text-gold shadow-lg">
        <Icon size={24} />
      </div>
    </div>
    <div className="p-8 flex flex-col flex-1">
      <h3 className="text-2xl font-serif mb-4 group-hover:text-gold transition-colors">{title}</h3>
      <p className="text-gray-500 text-sm mb-8 leading-relaxed flex-1">{description}</p>
      <Link to={slug} className="inline-flex items-center text-sm font-bold uppercase tracking-wider text-luxury-black group-hover:text-gold transition-colors">
        Learn More <ArrowUpRight className="ml-2" size={16} />
      </Link>
    </div>
  </motion.div>
);

const ServicesPage = () => {
  const allServices = [
    { 
      title: 'Modular Kitchen', 
      icon: LayoutDashboard, 
      image: 'https://i.ibb.co/C59RDH6Y/Modular-Kitchen.png', 
      slug: '/modular-kitchen-giridih',
      desc: 'Modern, space-saving kitchen designs with BWP plywood and premium hardware for Giridih homes.'
    },
    { 
      title: 'False Ceiling', 
      icon: Square, 
      image: 'https://i.ibb.co/ns38s7vy/False-Ceiling.png', 
      slug: '/false-ceiling-giridih',
      desc: 'Elegant POP, Gypsum, and PVC ceiling designs with beautiful cove lighting and spotlights.'
    },
    { 
      title: 'Bedroom Interior', 
      icon: Heart, 
      image: 'https://i.ibb.co/j9PzGx7v/Wardrobe-Design.png', 
      slug: '/bedroom-interior-design-giridih',
      desc: 'Custom master bedrooms and wardrobes that combine luxury, comfort, and functionality.'
    },
    { 
      title: 'Living Room Design', 
      icon: Layout, 
      image: 'https://i.ibb.co/jx3PTkm/Living-Room-Design.png', 
      slug: '/living-room-design-giridih',
      desc: 'Stunning TV units, luxury partitions, and sofa arrangements to make your living area stand out.'
    },
    { 
      title: 'Office Interior', 
      icon: Wrench, 
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800', 
      slug: '/office-interior-giridih',
      desc: 'Productive workspace designs for offices and shops in Giridih and surrounding cities.'
    },
    { 
      title: 'PVC Ceiling', 
      icon: Shield, 
      image: 'https://i.ibb.co/DDLpDMQX/PVC-Ceiling.png', 
      slug: '/false-ceiling-giridih',
      desc: 'Durable, moisture-proof PVC ceiling solutions perfect for Jharkhand weather.'
    },
    { 
      title: 'Wardrobe Design', 
      icon: Box, 
      image: 'https://i.ibb.co/j9PzGx7v/Wardrobe-Design.png', 
      slug: '/bedroom-interior-design-giridih',
      desc: 'Space-efficient sliding and openable wardrobes with premium laminate textures.'
    },
    { 
      title: 'Full Home Interior', 
      icon: Star, 
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800', 
      slug: '/contact',
      desc: 'Complete turnkey interior solutions for new homes in Giridih from design to handover.'
    },
  ];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Interior Design",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Sanjay Interior Designer",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Giridih",
        "addressRegion": "JH",
        "addressCountry": "IN"
      }
    },
    "areaServed": ["Giridih", "Sihodih", "Barganda", "Dhanbad", "Madhupur", "Bokaro"],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Interior Design Services",
      "itemListElement": allServices.map(s => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": s.title
        }
      }))
    }
  };

  return (
    <main className="pt-20">
      <SEO 
        title="Interior Design Services in Giridih | Modular Kitchen & False Ceiling"
        description="Premium interior services in Giridih including modern modular kitchen, luxury false ceiling, bedroom design, and office interiors by Sanjay Interior Designer."
        path="/services"
      />
      <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>

      {/* Hero Section */}
      <section className="bg-luxury-black py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200" alt="Bkg" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
           <Link to="/" className="inline-flex items-center text-gold font-bold mb-8 hover:translate-x-[-4px] transition-transform">
             <ArrowLeft size={16} className="mr-2" /> Back to Home
           </Link>
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-4xl md:text-7xl font-serif text-white mb-6"
           >
             Interior Design Services in <span className="text-gold">Giridih</span>
           </motion.h1>
           <p className="text-gray-400 max-w-2xl mx-auto mb-12 text-lg">
             Modern modular kitchen, false ceiling, bedroom, living room and complete home interior solutions in Giridih.
           </p>
           <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a href="tel:7004487426" className="bg-gold text-white px-10 py-5 rounded-full font-bold shadow-xl hover:scale-105 transition-all">Get Free Estimate</a>
              <a 
                href="https://wa.me/917004487426?text=Hello%2C%20I%20want%20interior%20design%20service%20in%20Giridih." 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-luxury-black px-10 py-5 rounded-full font-bold shadow-xl hover:scale-105 transition-all"
              >
                WhatsApp Now
              </a>
           </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-luxury-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {allServices.map((service, idx) => (
                <ServiceCard 
                  key={idx}
                  title={service.title}
                  description={service.desc}
                  icon={service.icon}
                  image={service.image}
                  slug={service.slug}
                />
              ))}
           </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
              <h2 className="text-4xl font-serif mb-4">Why Homeowners Trust Us</h2>
              <div className="h-1 w-20 bg-gold mx-auto"></div>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { title: 'Affordable Luxury', desc: 'Premium designs at prices that fit Giridih market budgets.', icon: Zap },
                { title: 'Modern Materials', desc: 'We only use BWP plywood and branded hardware like Hafele.', icon: Shield },
                { title: 'Fast Delivery', desc: 'On-time project completion within 30-45 days.', icon: Clock },
              ].map((item, idx) => (
                <div key={idx} className="text-center p-8 rounded-3xl bg-luxury-cream border border-gray-100">
                   <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-gold mx-auto mb-6 shadow-sm">
                      <item.icon size={32} />
                   </div>
                   <h4 className="text-xl font-bold mb-4">{item.title}</h4>
                   <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-luxury-cream">
        <div className="max-w-4xl mx-auto px-4">
           <h2 className="text-4xl font-serif mb-12 text-center">Service <span className="text-gold">FAQs</span></h2>
           <div className="space-y-6">
              {[
                { q: 'What is the modular kitchen cost in Giridih?', a: 'Prices start from ₹80,000 for basic L-shape designs and go up depending on materials and hardware.' },
                { q: 'Do you provide false ceiling work?', a: 'Yes, we are specialists in POP, PVC, and Gypsum false ceiling work in Giridih.' },
                { q: 'How long does interior work take?', a: 'A full home interior typically takes 45-60 days. Small projects like a kitchen take 15-20 days.' },
                { q: 'Which areas do you serve?', a: 'We serve Giridih, Sihodih, Barganda, Dhanbad, Madhupur, and Bokaro.' },
              ].map((faq, idx) => (
                <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm">
                   <h4 className="font-bold mb-3">{faq.q}</h4>
                   <p className="text-gray-500 text-sm">{faq.a}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Service Areas & CTA */}
      <section className="bg-gold py-20 text-white text-center">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl font-serif mb-6">Serving Giridih & Surrounding Areas</h2>
            <p className="mb-10 text-white/80">Available in Giridih, Sihodih, Barganda, Dhanbad, Madhupur, & Bokaro.</p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a href="tel:7004487426" className="bg-luxury-black text-white px-12 py-5 rounded-full font-bold text-xl shadow-xl hover:scale-105 transition-transform">Call Now</a>
              <a 
                href="https://wa.me/917004487426?text=Hello%2C%20I%20want%20interior%20design%20service%20in%20Giridih." 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-gold px-12 py-5 rounded-full font-bold text-xl shadow-xl hover:scale-105 transition-transform"
              >
                WhatsApp Us
              </a>
            </div>
         </div>
      </section>
    </main>
  );
};

const ServicePage = ({ title, serviceTitle, description, slug, image }: { title: string, serviceTitle: string, description: string, slug: string, image: string }) => (
  <main className="pt-24">
    <SEO title={title} description={description} path={slug} />
    <section className="h-[50vh] relative flex items-center justify-center overflow-hidden">
      <img src={image} alt={serviceTitle} className="absolute inset-0 w-full h-full object-cover brightness-50" referrerPolicy="no-referrer" />
      <div className="absolute top-8 left-8 z-20">
        <Link to="/services" className="bg-white/10 backdrop-blur-md text-white px-6 py-2 rounded-full flex items-center text-sm font-bold border border-white/20 hover:bg-white/20 transition-all">
          <ArrowLeft size={16} className="mr-2" /> Back to Services
        </Link>
      </div>
      <div className="relative z-10 text-center text-white px-4">
         <motion.h1 initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-4xl md:text-6xl font-serif mb-4">{serviceTitle}</motion.h1>
         <p className="text-gold uppercase tracking-[0.2em] font-bold text-sm">Professional Construction & Design</p>
      </div>
    </section>

    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
             <h2 className="text-3xl font-serif mb-6">{serviceTitle} in Giridih</h2>
             <p className="text-gray-600 mb-6 leading-relaxed">
               {description} Our expert team at Sanjay Interior Designer provides high-quality {serviceTitle.toLowerCase()} work across Giridih, Jharkhand.
             </p>
             <ul className="space-y-4 mb-10">
               {['Premium Quality Materials', 'Customized Designs', 'Expert Installation', 'Affordable Pricing'].map((f, i) => (
                 <li key={i} className="flex items-center space-x-3">
                   <div className="w-6 h-6 bg-gold/10 rounded-full flex items-center justify-center text-gold">✓</div>
                   <span className="text-gray-700">{f}</span>
                 </li>
               ))}
             </ul>
             <a 
               href="https://wa.me/917004487426?text=Hello%2C%20I%20want%20interior%20design%20service%20in%20Giridih." 
               target="_blank"
               rel="noopener noreferrer"
               className="bg-luxury-black text-white px-10 py-5 rounded-full font-bold hover:bg-gold transition-colors inline-block"
             >
               Get Latest Quote
             </a>
          </div>
          <div className="grid grid-cols-1 gap-4">
             <img src={image} alt={serviceTitle} className="rounded-3xl shadow-xl w-full aspect-[4/3] object-cover" referrerPolicy="no-referrer" />
          </div>
       </div>
    </section>
  </main>
);

const PortfolioPage = () => {
  const [filter, setFilter] = useState('All');
  const [currentTransform, setCurrentTransform] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const transformations = [
    {
      title: 'Modular Kitchen Transformation',
      image: 'https://i.ibb.co/GQPNJ8p5/Modular-Kitchen-transformation-pic.png',
      desc: 'Typical old-style kitchen to high-gloss luxury modular kitchen.'
    },
    {
      title: 'Bedroom Interior Transformation',
      image: 'https://i.ibb.co/WWtV5rHh/Bedroom-Interior-transformation-pic.png',
      desc: 'Standard room to premium master bedroom with custom wardrobe.'
    },
    {
      title: 'Living Room Transformation',
      image: 'https://i.ibb.co/svZjt4N1/Living-room-transformation-before-and-after.png',
      desc: 'Empty hall to stunning modern living space with TV unit.'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTransform((prev) => (prev + 1) % transformations.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const categories = ['All', 'Modular Kitchen', 'Bedroom Interior', 'Living Room', 'False Ceiling', 'Office Interior'];

  const projects = [
    {
      id: 1,
      title: 'Modern Luxury Kitchen',
      category: 'Modular Kitchen',
      location: 'Sihodih, Giridih',
      slug: 'modern-luxury-kitchen-giridih',
      image: 'https://i.ibb.co/C59RDH6Y/Modular-Kitchen.png',
      description: 'Matte charcoal finish cabinets with gold hardware and quartz countertop.',
      duration: '15 Days',
      area: '120 sq.ft'
    },
    {
      id: 2,
      title: 'Royal Master Bedroom',
      category: 'Bedroom Interior',
      location: 'Barganda, Giridih',
      slug: 'royal-master-bedroom-giridih',
      image: 'https://i.ibb.co/j9PzGx7v/Wardrobe-Design.png',
      description: 'Velvet upholstered headboard with warm island lighting and sliding wardrobe.',
      duration: '12 Days',
      area: '250 sq.ft'
    },
    {
      id: 3,
      title: 'Contemporary TV Unit',
      category: 'Living Room',
      location: 'Madhupur, Jharkhand',
      slug: 'contemporary-tv-unit-giridih',
      image: 'https://i.ibb.co/jx3PTkm/Living-Room-Design.png',
      description: 'Fluted panel design with hidden LED strips and marble textures.',
      duration: '7 Days',
      area: '80 sq.ft'
    },
    {
      id: 4,
      title: 'Cove Light False Ceiling',
      category: 'False Ceiling',
      location: 'Gandey, Giridih',
      slug: 'cove-light-false-ceiling-giridih',
      image: 'https://i.ibb.co/ns38s7vy/False-Ceiling.png',
      description: 'Multi-layered POP ceiling with RGB cove lighting for a modern vibe.',
      duration: '10 Days',
      area: '400 sq.ft'
    },
    {
      id: 5,
      title: 'Executive Office Cabin',
      category: 'Office Interior',
      location: 'Dhanbad, Jharkhand',
      slug: 'executive-office-giridih',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
      description: 'Minimalist glass partitions and ergonomic desk layout for high productivity.',
      duration: '20 Days',
      area: '600 sq.ft'
    },
    {
      id: 6,
      title: 'Industrial Style Kitchen',
      category: 'Modular Kitchen',
      location: 'Giridih Market',
      slug: 'industrial-modular-kitchen-giridih',
      image: 'https://i.ibb.co/C59RDH6Y/Modular-Kitchen.png',
      description: 'Open shelving with wooden accents and high-gloss white cabinets.',
      duration: '14 Days',
      area: '150 sq.ft'
    }
  ];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const stats = [
    { label: 'Projects Done', value: '450+', icon: CheckCircle2 },
    { label: 'Happy Clients', value: '400+', icon: Heart },
    { label: 'Years Experience', value: '12+', icon: Star },
    { label: 'Design Experts', value: '15+', icon: Wrench },
  ];

  const portfolioSchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "name": "Sanjay Interior Designer Portfolio",
    "description": "Latest interior design projects in Giridih including kitchens, bedrooms, and false ceilings.",
    "creator": {
      "@type": "LocalBusiness",
      "name": "Sanjay Interior Designer"
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-luxury-cream">
      <SEO 
        title="Our Interior Design Portfolio | Sanjay Interior Designer Giridih" 
        description="Explore our latest modular kitchen, bedroom, false ceiling and complete home interior projects in Giridih, Jharkhand." 
        path="/portfolio" 
      />
      <script type="application/ld+json">{JSON.stringify(portfolioSchema)}</script>

      {/* Header */}
      <section className="bg-luxury-black text-white py-24 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <Link to="/" className="inline-flex items-center text-gold font-bold mb-8 hover:translate-x-[-4px] transition-transform">
             <ArrowLeft size={16} className="mr-2" /> Back to Home
          </Link>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif mb-6"
          >
            Our Design <span className="text-gold italic">Legacy</span>
          </motion.h1>
          <p className="text-gray-400 text-lg md:text-xl">
            Transforming spaces into luxury sanctuaries across Giridih and Jharkhand since 2014.
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="max-w-7xl mx-auto px-4 -mt-12 mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 md:p-8 rounded-3xl shadow-xl border border-gray-50 text-center group"
            >
              <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center text-gold mx-auto mb-4 group-hover:bg-gold group-hover:text-white transition-colors">
                <stat.icon size={24} />
              </div>
              <div className="text-3xl font-serif font-bold text-luxury-black mb-1">{stat.value}</div>
              <div className="text-xs uppercase tracking-widest text-gray-500 font-bold">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 mb-12 overflow-x-auto">
        <div className="flex space-x-3 md:justify-center min-w-max pb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-8 py-3 rounded-full text-sm font-bold transition-all border shrink-0",
                filter === cat 
                  ? "bg-gold text-white border-gold shadow-lg shadow-gold/20" 
                  : "bg-white text-gray-500 border-gray-100 hover:border-gold"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all h-[500px]"
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay Detail */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-8 text-white">
                  <div className="mb-2">
                    <span className="bg-gold/90 backdrop-blur-sm text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold mb-1">{project.title}</h3>
                  <div className="flex items-center text-gray-300 text-xs mb-4">
                    <MapPin size={12} className="mr-1 text-gold" />
                    {project.location}
                  </div>
                  
                  <div className="h-0 group-hover:h-20 overflow-hidden transition-all duration-500 opacity-0 group-hover:opacity-100">
                    <p className="text-sm text-gray-300 line-clamp-2 mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <Link 
                      to={`/portfolio/${project.slug}`}
                      className="text-gold font-bold text-xs uppercase tracking-widest flex items-center border-b border-gold pb-1"
                    >
                      View Details <ArrowUpRight className="ml-2" size={14} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Before/After Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">The <span className="text-gold italic">Transformation</span></h2>
            <p className="text-gray-500">See how we turn empty shells into luxury living spaces.</p>
          </div>
          
          <div className="relative group max-w-5xl mx-auto">
             <AnimatePresence mode="wait">
               <motion.div 
                 key={currentTransform}
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 transition={{ duration: 0.8 }}
                 onClick={() => setShowModal(true)}
                 className="relative bg-luxury-cream p-4 md:p-8 rounded-[4rem] border border-gray-100 shadow-2xl cursor-pointer overflow-hidden group"
               >
                 <img 
                   src={transformations[currentTransform].image} 
                   alt={transformations[currentTransform].title} 
                   className="w-full h-auto rounded-[3rem] shadow-xl hover:scale-[1.02] transition-transform duration-700" 
                   referrerPolicy="no-referrer" 
                 />
                 
                 <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-[4rem]">
                    <div className="bg-white/20 backdrop-blur-md p-6 rounded-full border border-white/30 text-white transform scale-90 group-hover:scale-100 transition-transform">
                       <Maximize2 size={32} />
                    </div>
                 </div>

                 <div className="mt-8 text-center">
                    <h3 className="text-2xl font-serif font-bold text-luxury-black mb-2">{transformations[currentTransform].title}</h3>
                    <p className="text-gray-500 text-sm font-medium">{transformations[currentTransform].desc}</p>
                 </div>
               </motion.div>
             </AnimatePresence>

             {/* Indicators */}
             <div className="flex justify-center space-x-3 mt-10">
                {transformations.map((_, i) => (
                  <button 
                    key={i}
                    onClick={() => setCurrentTransform(i)}
                    className={cn(
                      "w-3 h-3 rounded-full transition-all duration-300",
                      currentTransform === i ? "bg-gold w-10" : "bg-gray-200"
                    )}
                  />
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Transformation Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-luxury-black/95 backdrop-blur-md"
            onClick={() => setShowModal(false)}
          >
            <button 
              className="absolute top-10 right-10 text-white hover:text-gold transition-colors z-[110]"
              onClick={() => setShowModal(false)}
            >
              <X size={40} />
            </button>
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-7xl w-full h-full flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
               <img 
                 src={transformations[currentTransform].image} 
                 alt={transformations[currentTransform].title}
                 className="max-w-full max-h-[85vh] object-contain rounded-3xl shadow-2xl"
                 referrerPolicy="no-referrer"
               />
               <div className="text-center mt-8 px-4">
                 <h3 className="text-white text-3xl font-serif mb-2">{transformations[currentTransform].title}</h3>
                 <p className="text-white/60 text-lg">{transformations[currentTransform].desc}</p>
                 <div className="flex justify-center space-x-6 mt-8">
                    <a href="tel:7004487426" className="bg-gold text-white px-8 py-3 rounded-full font-bold">Call Now</a>
                    <a 
                      href="https://wa.me/917004487426?text=Hello%2C%20I%20want%20interior%20design%20service%20in%20Giridih." 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white text-luxury-black px-8 py-3 rounded-full font-bold"
                    >
                      WhatsApp Us
                    </a>
                 </div>
               </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Testimonials */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: 'Amit Kumar', loc: 'Barganda, Giridih', text: 'Sanjay ji transformed my 3BHK into a dream home. The modular kitchen is stunning and functional.' },
                { name: 'Priya Singh', loc: 'Sihodih, Giridih', text: 'Best false ceiling work I have seen in Jharkhand. On time and clean work.' },
                { name: 'Rajesh Gupta', loc: 'Madhupur', text: 'Very professional. The office interior work significantly improved our productivity.' },
              ].map((t, idx) => (
                <div key={idx} className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all">
                   <div className="flex text-gold mb-6">
                      {[1, 2, 3, 4, 5].map(s => <Star key={s} size={14} fill="currentColor" />)}
                   </div>
                   <p className="text-gray-600 italic mb-8 leading-relaxed">"{t.text}"</p>
                   <div>
                      <h4 className="font-bold text-luxury-black">{t.name}</h4>
                      <p className="text-xs text-gray-400 font-medium">{t.loc}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="pb-24 px-4">
        <div className="max-w-5xl mx-auto bg-luxury-black rounded-[3rem] p-8 md:p-16 text-center text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <h2 className="text-3xl md:text-5xl font-serif mb-8 relative z-10">Have a project in <span className="text-gold italic">mind?</span></h2>
          <p className="text-gray-400 mb-12 text-lg relative z-10">Get a free estimated budget and 2D layout before we start.</p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6 relative z-10">
             <a 
               href="https://wa.me/917004487426?text=Hello%2C%20I%20want%20interior%20design%20service%20in%20Giridih." 
               target="_blank"
               rel="noopener noreferrer"
               className="bg-white text-luxury-black px-12 py-5 rounded-full font-bold text-xl shadow-xl hover:scale-105 transition-transform flex items-center justify-center font-bold"
             >
               <MessageSquare className="mr-2 text-green-600" />
               Start WhatsApp
             </a>
             <Link to="/contact" className="border-2 border-white/20 text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-white hover:text-luxury-black transition-all">
               Contact Form
             </Link>
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            ></motion.div>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 50 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 50 }} 
              className="bg-white w-full max-w-5xl rounded-[3rem] overflow-hidden relative z-[101] shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
            >
               <button 
                 onClick={() => setSelectedProject(null)}
                 className="absolute top-6 right-6 z-10 bg-black text-white p-3 rounded-full hover:bg-gold transition-colors"
               >
                 <X size={20} />
               </button>
               
               <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
                  <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
               </div>
               <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col overflow-y-auto">
                  <span className="text-gold font-bold uppercase tracking-[0.2em] text-xs mb-4">{selectedProject.category}</span>
                  <h2 className="text-4xl font-serif mb-6">{selectedProject.title}</h2>
                  <p className="text-gray-600 mb-8 leading-relaxed">
                    Designed with precision for our client in {selectedProject.location}. {selectedProject.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-8 mb-12">
                     <div className="bg-luxury-cream p-6 rounded-3xl">
                        <div className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-2">Duration</div>
                        <div className="text-xl font-serif text-luxury-black">{selectedProject.duration}</div>
                     </div>
                     <div className="bg-luxury-cream p-6 rounded-3xl">
                        <div className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-2">Total Area</div>
                        <div className="text-xl font-serif text-luxury-black">{selectedProject.area}</div>
                     </div>
                  </div>

                  <div className="mt-auto pt-8 border-t border-gray-100 flex items-center justify-between">
                     <div className="flex flex-col">
                        <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">Interested?</span>
                        <span className="text-lg font-serif">Get one like this</span>
                     </div>
                     <a href="tel:7004487426" className="bg-gold text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-luxury-black transition-colors">
                        Call Now
                     </a>
                  </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const PortfolioDetail = () => {
  const { slug } = useParams();
  
  // Dummy project data lookup by slug (in a real app, this would be more robust)
  const projects = [
    {
      slug: 'modern-luxury-kitchen-giridih',
      title: 'Modern Luxury Kitchen',
      category: 'Modular Kitchen',
      location: 'Sihodih, Giridih',
      image: 'https://i.ibb.co/C59RDH6Y/Modular-Kitchen.png',
      description: 'A masterpiece of modern design. This kitchen features matte charcoal cabinets, high-end gold hardware, and a pristine marble countertop.',
      duration: '15 Days',
      area: '120 sq.ft',
      longDesc: 'Our team at Sanjay Interior Designer performed a complete overhaul of this kitchen space in Sihodih. We focused on the "Work Triangle" concept to ensure maximum efficiency for a busy Jharkhand household. The BWP plywood ensures durability against humidity, while the acrylic finish adds a touch of pure luxury.'
    },
    {
      slug: 'royal-master-bedroom-giridih',
      title: 'Royal Master Bedroom',
      category: 'Bedroom Interior',
      location: 'Barganda, Giridih',
      image: 'https://i.ibb.co/j9PzGx7v/Wardrobe-Design.png',
      description: 'Luxury sleeping quarters with customized furniture and lighting.',
      duration: '12 Days',
      area: '250 sq.ft',
      longDesc: 'Located in the heart of Barganda, this master bedroom project was about creating a sanctuary. We used a velvet upholstered headboard and integrated a walk-in wardrobe with sliding glass doors. The lighting plan includes warm island lights and dimmable cove lights for a cozy atmosphere.'
    }
  ];

  const project = projects.find(p => p.slug === slug) || projects[0];

  return (
    <main className="pt-32 pb-20 px-4 max-w-7xl mx-auto min-h-screen">
      <SEO 
        title={`${project.title} | Interior Project in Giridih`} 
        description={`${project.title} by Sanjay Interior Designer in ${project.location}. ${project.description}`} 
        path={`/portfolio/${slug}`} 
      />
      
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <Link to="/portfolio" className="inline-flex items-center text-gold font-bold mb-8 hover:translate-x-[-4px] transition-transform">
          <ArrowLeft size={16} className="mr-2" /> Back to Portfolio
        </Link>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
           <div className="space-y-6">
              <span className="text-gold font-bold uppercase tracking-[0.2em] text-xs">{project.category}</span>
              <h1 className="text-4xl md:text-6xl font-serif leading-tight">{project.title}</h1>
              <div className="flex items-center text-gray-500 font-bold">
                 <MapPin size={18} className="mr-2 text-gold" />
                 {project.location}
              </div>
              <p className="text-gray-600 text-lg leading-relaxed pt-4 border-t border-gray-100">
                {project.longDesc}
              </p>
              
              <div className="grid grid-cols-2 gap-4 py-8">
                 <div className="bg-luxury-cream p-6 rounded-3xl">
                    <div className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Timeline</div>
                    <div className="text-xl font-bold">{project.duration}</div>
                 </div>
                 <div className="bg-luxury-cream p-6 rounded-3xl">
                    <div className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Space Size</div>
                    <div className="text-xl font-bold">{project.area}</div>
                 </div>
              </div>

              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-10">
                 <a href="tel:7004487426" className="bg-luxury-black text-white px-10 py-5 rounded-full font-bold shadow-xl flex items-center justify-center">Get a Similar Quote</a>
                 <a 
                   href="https://wa.me/917004487426?text=Hello%2C%20I%20want%20interior%20design%20service%20in%20Giridih." 
                   target="_blank"
                   rel="noopener noreferrer"
                   className="bg-white text-gold border border-gold px-10 py-5 rounded-full font-bold flex items-center justify-center"
                 >
                   WhatsApp Chat
                 </a>
              </div>
           </div>
           
           <div className="space-y-6">
              <img src={project.image} alt={project.title} className="w-full rounded-[3rem] shadow-2xl" />
              <div className="grid grid-cols-2 gap-6">
                 <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=400" alt="Detail 1" className="rounded-3xl" />
                 <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=400" alt="Detail 2" className="rounded-3xl" />
              </div>
           </div>
        </div>
      </motion.div>
    </main>
  );
};

const MapSection = () => (
  <section className="py-24 bg-white">
     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
           <div>
              <span className="text-gold font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Our Location</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">Visit Our Interior <span className="text-gold italic">Design Studio</span> in Giridih</h2>
              <p className="text-gray-600 mb-10 text-lg leading-relaxed">
                Get modern modular kitchen, false ceiling and complete home interior solutions in Giridih. We are easily accessible on the National Highway.
              </p>
              
              <div className="space-y-6 mb-12">
                 <div className="flex items-start space-x-4">
                    <div className="bg-gold/10 p-3 rounded-xl text-gold shrink-0"><MapPin size={20} /></div>
                    <div>
                       <h4 className="font-bold text-luxury-black">Studio Address</h4>
                       <p className="text-gray-500 text-sm">114A, National Highway, Pandardih, Sihodih, Giridih, Jharkhand 815302</p>
                    </div>
                 </div>
                 <div className="flex items-start space-x-4">
                    <div className="bg-gold/10 p-3 rounded-xl text-gold shrink-0"><Clock size={20} /></div>
                    <div>
                       <h4 className="font-bold text-luxury-black">Working Hours</h4>
                       <p className="text-gray-500 text-sm">Mon - Sat: 09:00 AM - 08:00 PM</p>
                    </div>
                 </div>
              </div>

              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                 <a 
                   href="https://www.google.com/maps/dir/?api=1&destination=24.2109615,86.3043522" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="bg-gold text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-luxury-black transition-all flex items-center justify-center group"
                 >
                   Get Directions <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
                 </a>
                 <a href="tel:7004487426" className="border-2 border-luxury-black text-luxury-black px-8 py-4 rounded-full font-bold hover:bg-luxury-black hover:text-white transition-all flex items-center justify-center">
                   <Phone size={18} className="mr-2" /> Call Now
                 </a>
              </div>
           </div>
           
           <div className="relative h-[450px] md:h-[550px] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white group">
              <iframe 
                src="https://maps.google.com/maps?q=Sanjay%20Interior%20Designer%20Giridih%20Sihodih&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Sanjay Interior Designer Studio Location"
                className="grayscale hover:grayscale-0 transition-all duration-700"
              ></iframe>
              <a 
                href="https://www.google.com/maps/dir/?api=1&destination=24.2109615,86.3043522" 
                target="_blank" 
                rel="noopener noreferrer"
                className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-luxury-black/20"
              >
                <div className="bg-white text-luxury-black px-6 py-3 rounded-full font-bold shadow-2xl">
                  Open in Google Maps
                </div>
              </a>
           </div>
        </div>
     </div>
  </section>
);

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Modular Kitchen Design',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp Message
    const whatsappNumber = '917004487426';
    const messageText = `*New Website Inquiry*%0A--------------------------%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Service:* ${formData.service}%0A*Message:* ${formData.message}`;
    
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${messageText}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Reset Form
    setFormData({
      name: '',
      phone: '',
      service: 'Modular Kitchen Design',
      message: ''
    });

    alert('Redirecting to WhatsApp to complete your inquiry...');
  };

  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto min-h-screen">
      <SEO title="Contact Us | Best Interior Designer in Giridih" description="Get a free design estimate from Sanjay Interior Designer. We serve Giridih, Dhanbad, and Madhupur." path="/contact" />
      <Link to="/" className="inline-flex items-center text-gold font-bold mb-8 hover:translate-x-[-4px] transition-transform">
        <ArrowLeft size={16} className="mr-2" /> Back to Home
      </Link>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start mb-24">
         <div>
           <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">Start Your <span className="text-gold italic">Dream Project</span></h1>
           <p className="text-gray-600 mb-12 text-lg leading-relaxed max-w-lg">
             Have a vision for your home or office? Let's bring it to life. Fill out the form or contact us through WhatsApp for an instant consultation.
           </p>
           
           <div className="space-y-6">
              <a 
                href="https://wa.me/917004487426?text=Hello%2C%20I%20want%20interior%20design%20service%20in%20Giridih." 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-6 p-8 rounded-3xl bg-green-50 border border-green-100 group transition-all hover:bg-green-100"
              >
                 <div className="bg-green-600 text-white p-4 rounded-2xl shadow-lg shrink-0 group-hover:scale-110 transition-transform"><MessageSquare size={28} /></div>
                 <div>
                    <h4 className="font-bold text-green-900 group-hover:text-green-950">Chat with Sanjay Ji</h4>
                    <p className="text-green-700/70 text-sm">Instant response on WhatsApp</p>
                 </div>
              </a>
              <div className="flex items-start space-x-6 p-8 rounded-3xl bg-white border border-gray-100">
                 <div className="bg-gold/10 p-4 rounded-2xl text-gold shrink-0"><Phone size={28} /></div>
                 <div>
                    <h4 className="font-bold text-luxury-black">Direct Call</h4>
                    <p className="text-gray-500 font-bold text-xl">+91 7004487426</p>
                 </div>
              </div>
           </div>
         </div>
         
         <div className="bg-white p-8 md:p-14 rounded-[3.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-50 relative">
            <div className="absolute top-0 right-10 -translate-y-1/2 bg-gold text-white p-4 rounded-full shadow-xl">
               <Star size={24} fill="currentColor" />
            </div>
            <form className="space-y-8" onSubmit={handleInquirySubmit}>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2 ml-4">Your Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe" 
                      className="w-full bg-gray-50 border-0 rounded-2xl px-6 py-5 focus:ring-2 focus:ring-gold outline-none text-luxury-black transition-all" 
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2 ml-4">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="7004487426" 
                      className="w-full bg-gray-50 border-0 rounded-2xl px-6 py-5 focus:ring-2 focus:ring-gold outline-none text-luxury-black transition-all" 
                      required 
                    />
                  </div>
               </div>
               <div>
                 <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2 ml-4">Choose Service</label>
                 <select 
                   name="service"
                   value={formData.service}
                   onChange={handleChange}
                   className="w-full bg-gray-50 border-0 rounded-2xl px-6 py-5 focus:ring-2 focus:ring-gold outline-none text-luxury-black transition-all cursor-pointer"
                 >
                    <option>Modular Kitchen Design</option>
                    <option>False Ceiling Work</option>
                    <option>Bedroom Interior</option>
                    <option>Full Home Interior</option>
                    <option>Office Interior</option>
                 </select>
               </div>
               <div>
                 <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2 ml-4">Message</label>
                 <textarea 
                   rows={4} 
                   name="message"
                   value={formData.message}
                   onChange={handleChange}
                   placeholder="Describe your requirement..." 
                   className="w-full bg-gray-50 border-0 rounded-2xl px-6 py-5 focus:ring-2 focus:ring-gold outline-none text-luxury-black transition-all resize-none" 
                   required
                 ></textarea>
               </div>
               <button type="submit" className="w-full bg-luxury-black text-white font-bold py-5 rounded-2xl shadow-xl hover:bg-gold transition-all text-lg tracking-wide transform active:scale-95">
                  Submit Inquiry
               </button>
            </form>
         </div>
      </div>

      <MapSection />
    </div>
  );
};

const BlogDetail = () => {
  const { slug } = useParams();
  
  const blogsData: Record<string, any> = {
    'best-modular-kitchen-design-giridih': {
      title: "Best Modular Kitchen Design in Giridih: Transform Your Home in 2026",
      description: "Looking for the best modular kitchen in Giridih? Read our comprehensive guide on designs, costs, materials, and why Sanjay Interior Designer is the top choice.",
      h1: "Best Modular Kitchen Design in Giridih: A Complete Guide for Modern Homeowners",
      image: "https://i.ibb.co/C59RDH6Y/Modular-Kitchen.png",
      intro: "Are you tired of working in an old-fashioned, cluttered kitchen where finding a spice jar feels like a treasure hunt? We get it. For families in Giridih, the kitchen isn't just a place to cook; it's the heart of the home. Whether you live in Barganda, Sihodih, or near the busy markets of Giridih, you deserve a kitchen that works as hard as you do.",
      sections: [
        {
          h2: "Why Every Home in Giridih Needs a Modular Kitchen",
          h3: "Maximum Space in Small Giridih Homes",
          content: "Most traditional kitchens in older Giridih homes waste a lot of space. Corner areas become 'dead zones' where dust collects. A modular kitchen uses clever solutions like Magic Corners and tall units to ensure every inch of your space is utilized. Even if you have a small apartment near the National Highway, we can make it feel like a luxury villa kitchen."
        },
        {
          h2: "Types of Modular Kitchen Layouts Perfect for Jharkhand Cooking Styles",
          content: "Indian cooking, especially in Jharkhand, involves heavy spice usage, plenty of storage for grains, and multiple family members helping out. Here are the layouts we suggest:",
          list: [
            "L-Shaped Kitchen: Perfect for small to medium families. It provides a natural 'work triangle'.",
            "U-Shaped Kitchen: Ideal for larger homes in areas like Dhanbad or Madhupur where the kitchen space is generous.",
            "Parallel Kitchen: Best for long, narrow spaces. It gives you two separate working counters.",
            "Island Kitchen: The ultimate luxury choice for open-plan homes."
          ]
        },
        {
          h2: "Choosing the Right Materials: Beating the Giridih Monsoon",
          content: "Jharkhand's weather can be tricky. During the monsoons, humidity levels in Giridih rise significantly. This is why we never settle for cheap MDF or local particle boards. For our clients in Giridih, we recommend:",
          list: [
            "BWP (Boiling Water Proof) Plywood: It won't swell up even if there's direct water contact.",
            "Acrylic Finishes: For that mirror-like high-gloss look that's easy to wipe clean after a spicy meal.",
            "Laminate Finishes: Durable, scratch-resistant, and available in over 1000 textures.",
            "Soft-Close Hardware: We use premium brands like Hafele or Hettich so your cabinets never 'slam' shut."
          ]
        },
        {
          h2: "What is the Modular Kitchen Design Cost in Giridih?",
          content: "One of the most common questions we get is: 'Sanjay ji, kitchen ka kharcha kitna aayega?'. While every kitchen is unique, here is a general idea of pricing in the Giridih market for 2026:",
          table: [
            { type: 'Basic (L-Shape)', price: '₹80,000 - ₹1.2 Lakhs' },
            { type: 'Standard (Premium Finish)', price: '₹1.5 Lakhs - ₹2.5 Lakhs' },
            { type: 'Luxury (Island/Hardware)', price: '₹3 Lakhs+' }
          ]
        },
        {
          h2: "Why Choose Sanjay Interior Designer for Your Kitchen?",
          content: "We aren't just another contractor. We are the best interior designer in Giridih because we care about the details. From 3D design visualizations before we even touch a hammer, to a 5-year warranty on all woodwork, we provide a stress-free experience from Sihodih to Barganda."
        }
      ],
      faqs: [
        { q: "How long does it take to install a modular kitchen in Giridih?", a: "Typically, the manufacturing takes 15-20 days at our workshop, and the on-site installation at your home in Giridih takes only 3-5 days." },
        { q: "Do you provide a warranty?", a: "Yes, we offer a comprehensive 5-year warranty on our woodworks and a lifetime warranty on selected premium hardware." },
        { q: "Is the chimney installation included?", a: "We help you select the best chimney and our team handles the installation as part of the full kitchen package." },
        { q: "Can I customize the kitchen if I already have a granite slab?", a: "Absolutely! We specialize in 'modular fitting' where we build cabinets around your existing granite slab to save you cost." },
        { q: "Which part of Giridih do you serve?", a: "We serve the entire Giridih district, including Barganda, Sihodih, Gandey, Jamua, and even nearby cities like Dhanbad and Madhupur." }
      ]
    },
    'interior-design-cost-giridih': {
      title: "Interior Design Cost in Giridih 2026 | Full Price Guide",
      description: "Planning your home interior in Giridih? Get the most accurate 2026 price guide for 1BHK, 2BHK, 3BHK, modular kitchens, and false ceilings by Sanjay Interior Designer.",
      h1: "Interior Design Cost in Giridih 2026: A Transparent Guide for Homeowners",
      image: "https://i.ibb.co/ns38s7vy/False-Ceiling.png",
      intro: "Thinking of giving your Giridih home a fresh, modern look? One of the biggest hurdles for homeowners in Jharkhand is understanding the actual 'market price.' Whether you're in Sihodih or Barganda, you deserve to know where every rupee goes. This guide breaks down the interior design cost in Giridih for 2026.",
      sections: [
        {
          h2: "Budget Breakdown by Apartment Size in Giridih",
          content: "Most families in Giridih live in independent houses or 2BHK/3BHK flats. Here is a rough budget estimate for full home interiors (including kitchen, wardrobes, and living room):",
          table: [
            { type: '1BHK Basic Interior', price: '₹2.5 Lakhs - ₹4 Lakhs' },
            { type: '2BHK Standard Interior', price: '₹4.5 Lakhs - ₹7 Lakhs' },
            { type: '3BHK Premium Interior', price: '₹8 Lakhs - ₹12 Lakhs+' }
          ]
        },
        {
          h2: "Itemized Costs for Interior Work in Jharkhand",
          h3: "Modular Kitchen Pricing",
          content: "In Giridih, modular kitchen prices are usually calculated based on the running foot or the finish. For 2026, expect ₹1,200 - ₹2,000 per sq.ft of the shutter area depending on whether you use Laminate or Acrylic."
        },
        {
          h3: "False Ceiling Work (POP vs PVC)",
          content: "False ceiling design is a favorite in Giridih. Here is the per square foot rate:",
          list: [
            "POP False Ceiling: ₹90 - ₹120 per sq.ft",
            "Gypsum False Ceiling: ₹100 - ₹130 per sq.ft",
            "PVC False Ceiling: ₹110 - ₹150 per sq.ft (Best for moisture zones)"
          ]
        },
        {
          h2: "Hidden Costs Every Giridih Homeowner Should Know",
          content: "Don't be fooled by low initial quotes. In Giridih, some contractors might miss these costs in their first estimate:",
          list: [
            "Electrical Point Relocation: Moving switchboards for your new modular kitchen.",
            "GST & Transportation: Materials coming from Dhanbad or Ranchi might have high freight costs.",
            "Civil Work: Breaking down walls or fixing dampness before painting.",
            "Hardware Upgrades: Switching from standard to soft-close hinges can add ₹15,000 to your budget."
          ]
        },
        {
          h2: "Why Cheap Interior Design Might Cost You More Later",
          content: "We often see homeowners in Giridih choosing local carpenters who use cheap blockboard or local glue. Jharkhand's humidity can cause these to peel off in just 2 years. At Sanjay Interior Designer, we use only ISI-grade BWP plywood, saving you from expensive repairs in the future."
        }
      ],
      faqs: [
        { q: "Is the design consultation free?", a: "Yes, we provide free site measurements and a preliminary 2D layout for all Giridih projects." },
        { q: "How can I reduce my interior cost?", a: "Focusing on essentials like the modular kitchen and choosing high-quality laminates instead of acrylic can save you up to 20%." },
        { q: "Does the cost include furniture?", a: "The budgets mentioned are for fixed woodwork like cabinets and wardrobes. Loose furniture like sofas and beds is extra." },
        { q: "Do you offer EMIs?", a: "We have associations with local financial institutions to help you with easy payment plans for your dream interior." }
      ]
    },
    'modern-bedroom-ideas-giridih': {
      title: "Modern Bedroom Design Ideas for Small Homes in Giridih",
      description: "Discover space-saving bedroom interior ideas for small homes in Giridih. From sliding wardrobes to hidden storage. Best master bedroom designer in Giridih.",
      h1: "Modern Bedroom Design Ideas for Small Homes in Giridih: Maximize Your Style",
      image: "https://i.ibb.co/j9PzGx7v/Wardrobe-Design.png",
      intro: "Living in a compact house in Giridih doesn't mean you have to compromise on style. Your bedroom should be your sanctuary. In this post, we explore how to make the most of small bedroom spaces in Jharkhand.",
      sections: [
        {
          h2: "Smart Storage Solutions for Compact Bedrooms",
          h3: "The Magic of Sliding Wardrobes",
          content: "In small bedrooms in Sihodih or Barganda, openable wardrobe doors can block the pathway. We recommend sliding wardrobes with mirror finishes to make the room feel twice as large."
        },
        {
          h2: "Light and Color: Choosing for Giridih Weather",
          content: "We suggest using lighter shades like beige, off-white, and pastel greens. These reflect light better, making small rooms airy during the hot Giridih summers."
        },
        {
          h2: "The 'Statement Wall' Concept",
          content: "Even a small room can have luxury. A fluted panel behind your bed or a beautiful wallpaper can transform the entire vibe without taking up floor space."
        }
      ],
      faqs: [
        { q: "What is the best wardrobe depth for small rooms?", a: "Standard 2-foot depth is best, but for very tight spaces, we can design custom 20-inch units." },
        { q: "Do you design kids' bedrooms too?", a: "Yes, we specialize in bunk beds and study units for kids' rooms in Giridih." }
      ]
    },
    'false-ceiling-ideas-giridih': {
      title: "False Ceiling Design Ideas for Modern Homes in Giridih",
      description: "Looking for modern false ceiling designs in Giridih? Explore POP, light effects, and bedroom ceiling ideas for homes in Jharkhand by Sanjay Interior Designer.",
      h1: "False Ceiling Design Ideas for Modern Homes: Elevate Your Giridih Lifestyle",
      image: "https://i.ibb.co/ns38s7vy/False-Ceiling.png",
      intro: "A beautiful home isn't just about the floor and walls; it's about what's above you too. In Giridih, more homeowners are realizing that a plain ceiling is a missed opportunity for elegance. Whether you want a simple border or a grand chandelier-ready ceiling, false ceilings transform the vibe of any room.",
      sections: [
        {
          h2: "Top False Ceiling Trends for 2026",
          h3: "Layered POP Designs",
          content: "Layered designs create depth. For living rooms in Giridih, we often suggest a 'step' design where LED strips are hidden in the grooves, providing a soft glow that makes the room look high-end."
        },
        {
          h2: "Lighting: The Secret Ingredient",
          content: "A false ceiling is only as good as its lighting. In our Jharkhand projects, we mix three types of lights:",
          list: [
            "Cove Lighting: Indirect light that creates a floating ceiling effect.",
            "Spotlights: Directed light for wall paintings or showpieces.",
            "Panel Lights: Uniform white or warm light for general visibility."
          ]
        },
        {
          h2: "Small Room Ceiling Magic",
          content: "Don't think your small 10x10 bedroom in Giridih can't have a false ceiling. We use minimal peripheral designs to keep the center high, preventing the 'caved-in' feeling while still adding style."
        },
        {
          h2: "Common Ceiling Mistakes to Avoid",
          content: "Many local contractors in Jharkhand don't use proper channels. This leads to cracks within a year. Always ensure your contractor uses 12mm gypsum boards and branded supporting sections.",
          list: [
            "Using low-quality plaster (leads to yellowing).",
            "Ignoring wiring access (makes repairs difficult).",
            "Over-designing (makes the room look smaller)."
          ]
        }
      ],
      faqs: [
        { q: "What is the cost of POP false ceiling in Giridih?", a: "Standard POP work starts from ₹90 per square foot, including material and labor." },
        { q: "Can I install a ceiling fan on a false ceiling?", a: "Yes, we fix the fan rod directly to the original concrete slab for safety, then build the false ceiling around it." }
      ]
    },
    'pvc-vs-pop-ceiling-giridih': {
      title: "PVC Ceiling vs POP Ceiling: Which is Better for Giridih Homes?",
      description: "Comparing PVC and POP ceilings for homes in Giridih, Jharkhand. Find out which is more durable, cost-effective, and moisture-resistant for your home.",
      h1: "PVC Ceiling vs POP Ceiling: The Ultimate Comparison for Homeowners in Giridih",
      image: "https://i.ibb.co/DDLpDMQX/PVC-Ceiling.png",
      intro: "Struggling to choose between PVC and POP? With Jharkhand's humid monsoons and dusty summers, your ceiling material choice matters. This guide helps Giridih residents make a smart, long-term decision.",
      sections: [
        {
          h2: "PVC Ceiling: The Moisture-Proof Champ",
          content: "PVC (Polyvinyl Chloride) panels are becoming extremely popular in Giridih, especially for balcony areas and bathrooms. They are waterproof, termite-proof, and come pre-finished.",
          table: [
            { type: 'Installation Speed', price: 'Very Fast (1 day)' },
            { type: 'Moisture Resistance', price: 'Excellent (100% Waterproof)' },
            { type: 'Maintenance', price: 'Zero (Just wipe clean)' }
          ]
        },
        {
          h2: "POP Ceiling: The Artist's Choice",
          content: "POP (Plaster of Paris) allows for intricate shapes and smooth finishes that PVC cannot match. If you want a luxury look for your main hall in Sihodih, POP is usually the winner.",
          table: [
            { type: 'Design Flexibility', price: 'Unlimited' },
            { type: 'Finish', price: 'Seamless & Smooth' },
            { type: 'Durability', price: 'Long-lasting if kept dry' }
          ]
        },
        {
          h2: "Cost Comparison in Giridih",
          content: "Budget is always a factor. Here's how they compare in the Giridih market:",
          list: [
            "POP Work: Lower material cost, higher labor cost.",
            "PVC Work: Higher material cost, very low labor cost.",
            "Overall: PVC usually ends up being 20% cheaper over the full project life."
          ]
        }
      ],
      faqs: [
        { q: "Which is better for a kitchen in Giridih?", a: "PVC is better for kitchens because it doesn't absorb oil fumes and is much easier to wipe clean." },
        { q: "Does POP ceiling attract termites?", a: "No, POP itself doesn't. But the wooden frames used by some old contractors might. We use only metal frames to avoid this." }
      ]
    },
    'living-room-trends-2026-giridih': {
      title: "Living Room Interior Design Trends 2026 in Giridih",
      description: "Latest living room trends for 2026. Warm neutrals, fluted panels, and modern TV units. Best living room designer in Giridih, Jharkhand.",
      h1: "Living Room Interior Design Trends 2026: Modern Inspiration for Giridih Homes",
      image: "https://i.ibb.co/jx3PTkm/Living-Room-Design.png",
      intro: "Your living room is the first place your guests see. In 2026, the trend in Giridih is shifting from 'pomp and show' to 'elegance and comfort'. We are seeing a huge demand for warm color palettes and functional media units.",
      sections: [
        {
          h2: "The Rise of Warm Neutrals",
          content: "White is out, Beige and 'Greige' are in. For Giridih homes, these colors create a calm atmosphere that masks the local dust better than pure brilliant white."
        },
        {
          h2: "Modern TV Units: More than just a shelf",
          content: "Floating TV units with fluted paneling in the background are the #1 trend in Jharkhand. It hides all the messy wires and gives a 'theatre' vibe to your hall.",
          list: [
            "LED Backlighting for theater effect.",
            "Hidden drawers for remote and accessories.",
            "Matching wall paint for a seamless look."
          ]
        },
        {
          h2: "Space-Saving Partitions",
          content: "Open-plan houses in Giridih often need a 'divider' between the living and dining areas. Luxury CNC-cut jaali or wooden rafters are stylish ways to define spaces without building a wall."
        }
      ],
      faqs: [
        { q: "How much does a living room interior cost in Giridih?", a: "Basic living room upgrades start from ₹1.5 Lakhs, covering TV unit, painting, and some false ceiling work." },
        { q: "Are sofa sets included in your designs?", a: "We design custom-made sofas that perfectly match the wall colors, though you can also buy readymade ones." }
      ]
    }
  };

  const blog = blogsData[slug || 'best-modular-kitchen-design-giridih'] || blogsData['best-modular-kitchen-design-giridih'];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": blog.faqs.map((f: any) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a
      }
    }))
  };

  return (
    <main className="pt-32 pb-20 px-4 max-w-4xl mx-auto min-h-screen">
      <SEO title={blog.title} description={blog.description} path={`/blogs/${slug}`} />
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <Link to="/blogs" className="inline-flex items-center text-gold font-bold mb-8 hover:translate-x-[-4px] transition-transform">
          <ArrowLeft size={16} className="mr-2" /> Back to Blogs
        </Link>
        <div className="flex items-center space-x-2 text-gold font-bold uppercase tracking-widest text-xs mb-4">
           <span>Design Journal</span>
           <span>•</span>
           <span>Giridih, Jharkhand</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-serif mt-2 mb-8 leading-tight">{blog.h1}</h1>
        
        <img 
          src={blog.image} 
          alt={blog.h1} 
          className="w-full rounded-[3rem] mb-12 shadow-2xl aspect-video object-cover"
          referrerPolicy="no-referrer"
        />

        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed font-sans">
          <p className="mb-10 text-xl text-luxury-black font-light leading-relaxed border-l-4 border-gold pl-6 italic">{blog.intro}</p>
          
          <div className="bg-luxury-cream p-8 rounded-3xl mb-12 border border-gray-100">
             <h4 className="font-bold mb-4 uppercase tracking-widest text-xs text-gold">Table of Contents</h4>
             <ul className="space-y-2 text-sm">
                {blog.sections.map((s: any, i: number) => (
                  <li key={i} className="hover:text-gold transition-colors cursor-pointer">• {s.h2}</li>
                ))}
             </ul>
          </div>

          {blog.sections.map((section: any, sidx: number) => (
            <div key={sidx} className="mb-16">
              <h2 className="text-3xl md:text-4xl font-serif text-luxury-black mb-6 mt-12">{section.h2}</h2>
              {section.h3 && <h3 className="text-2xl font-bold mb-6 text-gold flex items-center">
                 <ArrowUpRight className="mr-2" size={20} /> {section.h3}
              </h3>}
              <p className="mb-6">{section.content}</p>
              {section.list && (
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {section.list.map((item: any, lidx: number) => (
                    <li key={lidx} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-start space-x-3">
                      <div className="w-6 h-6 bg-gold/10 rounded-full flex items-center justify-center text-gold shrink-0 mt-0.5 font-bold text-xs">✓</div>
                      <span className="text-sm font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div className="overflow-hidden rounded-3xl border-4 border-luxury-cream my-10 shadow-xl">
                  <table className="w-full text-left">
                    <thead className="bg-luxury-black text-white">
                      <tr>
                        <th className="px-8 py-6 font-serif text-lg">Category</th>
                        <th className="px-8 py-6 font-serif text-lg">2026 Price Estimate</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white">
                      {section.table.map((row: any, ridx: number) => (
                        <tr key={ridx} className="border-t border-gray-100 hover:bg-luxury-cream/30 transition-colors">
                          <td className="px-8 py-6 font-bold text-luxury-black">{row.type}</td>
                          <td className="px-8 py-6 text-gold font-bold">{row.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}

          <section className="bg-luxury-black text-white p-12 md:p-20 rounded-[4rem] my-20 text-center relative overflow-hidden group">
             <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
             <h2 className="text-4xl md:text-5xl font-serif mb-8 relative z-10">Have a project in <span className="text-gold italic">mind?</span></h2>
             <p className="text-gray-400 mb-12 text-lg relative z-10">Get a free estimated budget and 2D layout before we start.</p>
             <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6 relative z-10">
                <a 
                  href="https://wa.me/917004487426?text=Hello%2C%20I%20want%20interior%20design%20service%20in%20Giridih." 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-luxury-black px-12 py-5 rounded-full font-bold text-xl shadow-xl hover:scale-105 transition-transform flex items-center justify-center font-bold"
                >
                  <MessageSquare className="mr-2 text-green-600" />
                  Start WhatsApp
                </a>
                <a href="tel:7004487426" className="bg-gold text-white px-12 py-5 rounded-full font-bold text-xl shadow-xl hover:scale-105 transition-transform flex items-center justify-center">
                  Call Sanjay Ji
                </a>
             </div>
          </section>

          <div className="mt-20 border-t border-gray-100 pt-16">
             <h2 className="text-3xl font-serif mb-12">Expert Answers for Giridih Homeowners</h2>
             <div className="grid grid-cols-1 gap-6">
                {blog.faqs.map((faq: any, fidx: number) => (
                   <div key={fidx} className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                      <h4 className="font-bold text-xl mb-4 text-luxury-black flex items-start">
                        <span className="text-gold mr-4 text-2xl font-serif mt-[-4px]">?</span> {faq.q}
                      </h4>
                      <p className="text-gray-500 pl-8 text-base leading-relaxed">{faq.a}</p>
                   </div>
                ))}
             </div>
          </div>
        </div>
      </motion.div>
    </main>
  );
};

// Update BlogsPage to link to the new detail page
const BlogsPage = () => (
  <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto min-h-screen">
    <SEO title="Blogs | Interior Design Tips & Trends Giridih" description="Latest blogs on interior design costs, modular kitchen trends, and false ceiling price in Giridih." path="/blogs" />
    <Link to="/" className="inline-flex items-center text-gold font-bold mb-8 hover:translate-x-[-4px] transition-transform">
      <ArrowLeft size={16} className="mr-2" /> Back to Home
    </Link>
    <h1 className="text-5xl font-serif mb-12 text-center">Design <span className="text-gold">Journal</span></h1>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {[
        { title: 'Living Room Interior Design Trends 2026', slug: 'living-room-trends-2026-giridih', date: 'May 8, 2026', image: 'https://i.ibb.co/jx3PTkm/Living-Room-Design.png' },
        { title: 'PVC Ceiling vs POP Ceiling – Which is Better?', slug: 'pvc-vs-pop-ceiling-giridih', date: 'May 7, 2026', image: 'https://i.ibb.co/DDLpDMQX/PVC-Ceiling.png' },
        { title: 'False Ceiling Design Ideas for Modern Homes', slug: 'false-ceiling-ideas-giridih', date: 'May 6, 2026', image: 'https://i.ibb.co/ns38s7vy/False-Ceiling.png' },
        { title: 'Best Modular Kitchen Design in Giridih', slug: 'best-modular-kitchen-design-giridih', date: 'May 5, 2026', image: 'https://i.ibb.co/C59RDH6Y/Modular-Kitchen.png' },
        { title: 'Interior Design Cost in Giridih 2026', slug: 'interior-design-cost-giridih', date: 'May 2, 2026', image: 'https://i.ibb.co/ns38s7vy/False-Ceiling.png' },
        { title: 'Modern Bedroom Design Ideas for Small Homes', slug: 'modern-bedroom-ideas-giridih', date: 'April 28, 2026', image: 'https://i.ibb.co/j9PzGx7v/Wardrobe-Design.png' },
      ].map((blog, idx) => (
        <motion.div key={idx} whileHover={{ y: -5 }} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
           <img src={blog.image} alt={blog.title} className="w-full aspect-[16/10] object-cover" referrerPolicy="no-referrer" />
           <div className="p-8">
              <span className="text-gold text-xs font-bold uppercase tracking-widest">{blog.date}</span>
              <h3 className="text-xl font-serif mt-2 mb-4 hover:text-gold transition-colors leading-tight">{blog.title}</h3>
              <Link to={`/blogs/${blog.slug}`} className="text-sm font-bold border-b border-gold pb-1">Read Article</Link>
           </div>
        </motion.div>
      ))}
    </div>
  </div>
);

// --- MAIN APP ---

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-luxury-cream">
          <Navbar />
          
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/blogs/:slug" element={<BlogDetail />} />
            <Route path="/portfolio/:slug" element={<PortfolioDetail />} />
            <Route path="/contact" element={<ContactPage />} />
            
            {/* Specific Service Pages for SEO */}
            <Route path="/modular-kitchen-giridih" element={
              <ServicePage 
                title="Modular Kitchen in Giridih | Modern Kitchen Designs"
                serviceTitle="Modular Kitchen"
                description="Modern and classic modular kitchen designs in Giridih. We use high-quality hardware and waterproof shutters."
                slug="/modular-kitchen-giridih"
                image="https://i.ibb.co/C59RDH6Y/Modular-Kitchen.png"
              />
            } />
            <Route path="/false-ceiling-giridih" element={
              <ServicePage 
                title="False Ceiling Work Giridih | POP & PVC Ceiling"
                serviceTitle="False Ceiling"
                description="Best false ceiling work in Giridih. Specialized in POP, Gypsum, and PVC ceilings with modern lighting."
                slug="/false-ceiling-giridih"
                image="https://i.ibb.co/ns38s7vy/False-Ceiling.png"
              />
            } />
            <Route path="/bedroom-interior-design-giridih" element={
              <ServicePage 
                title="Bedroom Interior Design Giridih | Wardrobe & Bed"
                serviceTitle="Bedroom Interior"
                description="Luxury bedroom designs in Giridih. Master bedrooms, kids rooms, and modern wardrobes."
                slug="/bedroom-interior-design-giridih"
                image="https://i.ibb.co/j9PzGx7v/Wardrobe-Design.png"
              />
            } />
            <Route path="/living-room-design-giridih" element={
              <ServicePage 
                title="Living Room Design Giridih | Modern TV Unit"
                serviceTitle="Living Room Design"
                description="Elegant living room interiors in Giridih. Specialized in TV units, partition walls, and sofa designs."
                slug="/living-room-design-giridih"
                image="https://i.ibb.co/jx3PTkm/Living-Room-Design.png"
              />
            } />
            <Route path="/office-interior-giridih" element={
              <ServicePage 
                title="Office Interior Giridih | Commercial Space Design"
                serviceTitle="Office Interior"
                description="Productive office spaces and shop interiors in Giridih. Modern layouts and ergonomic designs."
                slug="/office-interior-giridih"
                image="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200"
              />
            } />
            
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          
          <Footer />
          <StickyButtons />
          <DesktopStickyContacts />
        </div>
      </Router>
    </HelmetProvider>
  );
}
