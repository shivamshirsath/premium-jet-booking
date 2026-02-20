'use client';

import { motion, useInView } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

// --- Smooth Animated Counter ---
function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; 
      const increment = value / (duration / 16); 
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setDisplayValue(value);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref}>{displayValue.toLocaleString()}</span>;
}

export default function StatsBanner() {
  return (
    <section className="relative py-20 md:py-28 flex items-center justify-center bg-neutral-900 bg-[url('/images/stats-bg.jpg')] bg-cover bg-center bg-fixed overflow-hidden border-y border-neutral-800">
      
      {/* Lightened overlay so the airplane background is clearly visible */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Expanded max-width to push the text left and stats right */}
      <div className="max-w-[90rem] mx-auto px-6 md:px-12 relative z-10 w-full flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-10">
        
        {/* LEFT SIDE: Typography anchored with the gold line */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="w-full lg:w-auto flex items-stretch"
        >
          {/* The solid gold vertical accent line */}
          <div className="w-[3px] bg-[#EAB308] mr-6 md:mr-8 shadow-[0_0_10px_rgba(234,179,8,0.3)]" />
          
          <h2 className="font-serif text-white leading-[1.1]">
            <span className="block text-4xl md:text-5xl lg:text-6xl font-bold mb-2 tracking-wide">JetSetGo</span>
            <span className="block text-3xl md:text-4xl lg:text-5xl text-gray-200 font-normal">The No. 1</span>
            <span className="block text-3xl md:text-4xl lg:text-5xl text-gray-200 font-normal mt-1">Choice</span>
            <span className="block text-2xl md:text-3xl lg:text-[2.5rem] text-[#EAB308] italic mt-4 font-light tracking-wide">In Private Aviation</span>
          </h2>
        </motion.div>

        {/* RIGHT SIDE: The Stats Grid with subtle dividers */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
          className="w-full lg:w-auto flex flex-row flex-wrap sm:flex-nowrap items-center justify-start lg:justify-end gap-6 md:gap-10 lg:gap-12"
        >
          
          {/* Stat 1 */}
          <div className="flex flex-col items-start w-full sm:w-auto">
            <div className="text-4xl md:text-5xl lg:text-[3.5rem] font-serif text-white flex items-center tracking-tight mb-2 drop-shadow-md">
              <AnimatedNumber value={7427} />
              <span className="text-[#EAB308] ml-1 font-medium">+</span>
            </div>
            <p className="text-[10px] md:text-xs text-gray-300 uppercase tracking-[0.2em] font-medium pl-1">
              Landings
            </p>
          </div>

          {/* Faint Vertical Divider */}
          <div className="h-16 w-px bg-white/30 hidden sm:block" />

          {/* Stat 2 */}
          <div className="flex flex-col items-start w-full sm:w-auto">
            <div className="text-4xl md:text-5xl lg:text-[3.5rem] font-serif text-white flex items-center tracking-tight mb-2 drop-shadow-md">
              <AnimatedNumber value={419} />
              <span className="text-[#EAB308] ml-1 font-medium">+</span>
            </div>
            <p className="text-[10px] md:text-xs text-gray-300 uppercase tracking-[0.2em] font-medium pl-1">
              Destinations<br className="hidden sm:block" /> Served
            </p>
          </div>

          {/* Faint Vertical Divider */}
          <div className="h-16 w-px bg-white/30 hidden sm:block" />

          {/* Stat 3 */}
          <div className="flex flex-col items-start w-full sm:w-auto">
            <div className="text-4xl md:text-5xl lg:text-[3.5rem] font-serif text-white flex items-center tracking-tight mb-2 drop-shadow-md">
              <AnimatedNumber value={7426} />
              <span className="text-[#EAB308] ml-1 font-medium">+</span>
            </div>
            <p className="text-[10px] md:text-xs text-gray-300 uppercase tracking-[0.2em] font-medium pl-1">
              Happy<br className="hidden sm:block" /> Customers
            </p>
          </div>

        </motion.div>
      </div>
    </section>
  );
}