'use client';

import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, ChevronDown, Navigation } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Dancing_Script } from 'next/font/google';

// We import a cursive script font to mimic your logo style
const scriptFont = Dancing_Script({ subsets: ['latin'], weight: ['700'] });

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const router = useRouter();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > 50) setScrolled(true);
    else setScrolled(false);

    if (latest > previous && latest > 150) setHidden(true);
    else setHidden(false);
  });

  const handleNavigation = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (pathname === '/') {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      router.push(`/#${targetId}`);
    }
  };

  return (
    <>
      <motion.nav
        variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 transition-all duration-500 ${
          scrolled || mobileMenuOpen
            ? "bg-neutral-900/95 backdrop-blur-md shadow-lg py-4" 
            : "bg-transparent py-6"
        }`}
      >
        {/* LEFT SIDE: SCRIPT LOGO */}
        <div className="flex items-center">
            <Link href="/" className="z-50 cursor-pointer flex items-center relative group">
                <span className={`text-4xl md:text-5xl text-white tracking-wide pr-2 group-hover:text-gray-200 transition-colors ${scriptFont.className}`}>
                    JetSetGo
                </span>
                {/* The tiny plane icon flying above the 't'/'G' */}
                <Navigation 
                    size={18} 
                    fill="white" 
                    className="absolute -top-1 right-0 text-white rotate-45 opacity-90 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" 
                />
            </Link>
        </div>

        {/* RIGHT SIDE: DESKTOP MENU & PHONE */}
        <div className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-white">
          
          <div className="flex items-center gap-1 cursor-pointer hover:text-[#EAB308] transition-colors group">
            Products <ChevronDown size={16} className="group-hover:rotate-180 transition-transform duration-300"/>
          </div>

          <div className="flex items-center gap-1 cursor-pointer hover:text-[#EAB308] transition-colors group">
            Services <ChevronDown size={16} className="group-hover:rotate-180 transition-transform duration-300"/>
          </div>

          <a href="#fleet" onClick={(e) => handleNavigation(e, 'fleet')} className="cursor-pointer hover:text-[#EAB308] transition-colors">
            Our Fleet
          </a>

          <a href="#membership" onClick={(e) => handleNavigation(e, 'membership')} className="cursor-pointer hover:text-[#EAB308] transition-colors">
            Membership
          </a>

          <div className="flex items-center gap-1 cursor-pointer hover:text-[#EAB308] transition-colors group">
            About <ChevronDown size={16} className="group-hover:rotate-180 transition-transform duration-300"/>
          </div>

          <a href="#news" onClick={(e) => handleNavigation(e, 'news')} className="cursor-pointer hover:text-[#EAB308] transition-colors">
            News & Media
          </a>

          {/* Vertical Divider */}
          <div className="h-5 w-[1px] bg-white/30 mx-1"></div>

          {/* Phone Number Moved to the Far Right */}
          <a href="tel:911140845858" className="flex items-center gap-2 cursor-pointer hover:text-[#EAB308] transition-colors group">
             <Phone size={18} className="text-[#EAB308] group-hover:scale-110 transition-transform" />
             <span className="tracking-wide">91-11-40845858</span>
          </a>

        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="lg:hidden z-50">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="cursor-pointer p-2 text-white hover:text-[#EAB308] transition-colors duration-300"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </motion.nav>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-neutral-950 pt-32 px-6 lg:hidden flex flex-col items-center gap-8 text-white"
          >
            <div className="flex flex-col items-center gap-6 w-full text-lg">
                <span className="cursor-pointer hover:text-[#EAB308] flex items-center gap-2">Products <ChevronDown size={16}/></span>
                <span className="cursor-pointer hover:text-[#EAB308] flex items-center gap-2">Services <ChevronDown size={16}/></span>
                <a href="#fleet" onClick={(e) => handleNavigation(e, 'fleet')} className="cursor-pointer hover:text-[#EAB308]">Our Fleet</a>
                <a href="#membership" onClick={(e) => handleNavigation(e, 'membership')} className="cursor-pointer hover:text-[#EAB308]">Membership</a>
                <span className="cursor-pointer hover:text-[#EAB308] flex items-center gap-2">About <ChevronDown size={16}/></span>
                <a href="#news" onClick={(e) => handleNavigation(e, 'news')} className="cursor-pointer hover:text-[#EAB308]">News & Media</a>
            </div>

            {/* Mobile Phone Number at the bottom */}
            <div className="mt-8 pt-8 border-t border-neutral-800 w-full flex justify-center items-center gap-3">
                <Phone size={20} className="text-[#EAB308]" />
                <a href="tel:911140845858" className="text-xl font-medium tracking-wide hover:text-[#EAB308] transition-colors">
                    91-11-40845858
                </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}