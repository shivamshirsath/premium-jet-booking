'use client';

import Link from 'next/link';
import { Phone, ArrowRight, Twitter, Instagram, Facebook, Youtube, Linkedin, FileText } from 'lucide-react';

const exploreLinks = [
  { name: 'Our Fleet', href: '#' },
  { name: 'Our Services', href: '#' },
  { name: 'Membership', href: '#' },
  { name: 'JetSteals', href: '#' },
  { name: 'Airports', href: '#' },
  { name: 'About Us', href: '#' },
  { name: 'Career', href: '#' },
  { name: 'Contact Us', href: '#' },
];

const resourceLinks = [
  { name: 'Our Products', href: '#' },
  { name: 'News & Media', href: '#' },
  { name: 'Blogs', href: '#' },
  { name: 'FAQs', href: '#' },
  { name: 'eBook', href: '#' },
  { name: 'Product Brochure', href: '#' },
  { name: 'Privacy Policy', href: '#' },
  { name: 'Terms & Conditions', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-[#030303] pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[radial-gradient(ellipse_at_top,_rgba(234,179,8,0.03),_transparent_70%)] pointer-events-none" />

      <div className="max-w-[95rem] mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        
        {/* MAIN FOOTER GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* COLUMN 1: Brand & Contact (Takes up 4 columns) */}
          <div className="lg:col-span-4 flex flex-col pr-0 lg:pr-12">
            <h2 className="text-3xl md:text-4xl font-serif text-white font-bold mb-6 tracking-wide">
              JetSetGo
            </h2>
            <p className="text-[13px] text-neutral-400 font-light leading-relaxed mb-8">
              JetSetGo, a trusted choice for those valuing time, service, and reliability. Explore unique features to customize your private flying experience your way.
            </p>
            
            <a href="tel:+911140845858" className="flex items-center gap-4 group w-fit">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#EAB308] group-hover:bg-[#EAB308] group-hover:text-black transition-all duration-300">
                <Phone size={16} />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 font-bold mb-0.5">24/7 Concierge</span>
                <span className="text-sm text-white font-medium tracking-wide">IN +91-11-40845858</span>
              </div>
            </a>
          </div>

          {/* COLUMN 2: Explore Links (Takes up 2 columns) */}
          <div className="lg:col-span-2">
            <h4 className="text-[#EAB308] text-[10px] tracking-[0.2em] uppercase font-bold mb-6">Explore</h4>
            <ul className="space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-[13px] text-neutral-400 hover:text-white transition-colors duration-300 flex items-center gap-2 group">
                    <span className="w-0 h-px bg-[#EAB308] group-hover:w-3 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: Resources Links (Takes up 2 columns) */}
          <div className="lg:col-span-2">
            <h4 className="text-[#EAB308] text-[10px] tracking-[0.2em] uppercase font-bold mb-6">Resources</h4>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-[13px] text-neutral-400 hover:text-white transition-colors duration-300 flex items-center gap-2 group">
                    <span className="w-0 h-px bg-[#EAB308] group-hover:w-3 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: Newsletter & Socials (Takes up 4 columns) */}
          <div className="lg:col-span-4 flex flex-col">
            <h4 className="text-[#EAB308] text-[10px] tracking-[0.2em] uppercase font-bold mb-6">Get The Latest Updates</h4>
            
            {/* High-End Newsletter Input */}
            <form className="relative flex items-center mb-10 group">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-transparent border-b border-white/20 pb-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#EAB308] transition-colors"
                required
              />
              <button 
                type="submit" 
                className="absolute right-0 bottom-3 text-neutral-500 hover:text-[#EAB308] transition-colors"
              >
                <ArrowRight size={18} />
              </button>
            </form>

            {/* Social Icons */}
            <h4 className="text-white text-[10px] tracking-[0.2em] uppercase font-bold mb-4">Follow Our Journey</h4>
            <div className="flex items-center gap-3">
              <SocialIcon Icon={Twitter} href="#" />
              <SocialIcon Icon={Instagram} href="#" />
              <SocialIcon Icon={Facebook} href="#" />
              <SocialIcon Icon={Youtube} href="#" />
              <SocialIcon Icon={Linkedin} href="#" />
            </div>
          </div>

        </div>

        {/* DIVIDER LINE */}
        <div className="w-full h-px bg-white/10 mb-8" />

        {/* BOTTOM BAR: Locations & Legal */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          
          {/* Locations */}
          <div className="flex flex-wrap justify-center lg:justify-start items-center gap-x-3 gap-y-2 text-[11px] font-medium tracking-widest uppercase text-neutral-400">
            <span>Delhi</span>
            <span className="text-[#EAB308]">|</span>
            <span>Mumbai</span>
            <span className="text-[#EAB308]">|</span>
            <span>Bengaluru</span>
            <span className="text-[#EAB308]">|</span>
            <span>Dubai</span>
            <span className="text-[#EAB308]">|</span>
            <span>New York</span>
          </div>

          {/* Legal Documents (Replaced the scraping error "Phone" icons with proper document icons) */}
          <div className="flex flex-wrap justify-center lg:justify-end items-center gap-6">
            <LegalLink name="CSR Policy" href="#" />
            <LegalLink name="Annual Return 2023" href="#" />
            <LegalLink name="Annual Return 2024" href="#" />
          </div>

        </div>

      </div>
    </footer>
  );
}

// Sub-component for Social Icons
function SocialIcon({ Icon, href }: { Icon: any, href: string }) {
  return (
    <a 
      href={href} 
      className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 hover:bg-white hover:text-black hover:border-white transition-all duration-300"
    >
      <Icon size={14} />
    </a>
  );
}

// Sub-component for Legal Links
function LegalLink({ name, href }: { name: string, href: string }) {
  return (
    <a href={href} className="flex items-center gap-2 group">
      <FileText size={12} className="text-neutral-600 group-hover:text-[#EAB308] transition-colors" />
      <span className="text-[10px] tracking-wider text-neutral-500 group-hover:text-white transition-colors uppercase">
        {name}
      </span>
    </a>
  );
}