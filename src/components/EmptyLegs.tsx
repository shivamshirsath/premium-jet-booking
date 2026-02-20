'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Smartphone, ArrowRight } from 'lucide-react';

export default function EmptyLegs() {
  return (
    <section className="relative w-full bg-[#050505] py-20 lg:py-32 overflow-hidden border-t border-white/5">
      
      {/* LUXURY BACKGROUND AMBIANCE */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,_#111_0%,_#050505_60%)] pointer-events-none" />
      <div className="absolute left-0 top-0 w-full h-full bg-[linear-gradient(to_bottom,transparent_0%,rgba(234,179,8,0.02)_50%,transparent_100%)] pointer-events-none" />

      <div className="max-w-[100rem] mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        
        {/* Changed to a 12-column grid to give the images more horizontal room */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* 1. LEFT COLUMN: EDITORIAL TEXT AREA (Takes up 5 columns) */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col justify-center lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-[2px] w-10 bg-[#EAB308]" />
              <span className="text-[#EAB308] text-[10px] tracking-[0.3em] uppercase font-bold">
                Exclusive Access
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-serif text-white font-bold mb-6 tracking-tight leading-[1.1]">
              Great Deals on <br className="hidden lg:block" />
              <span className="italic font-light text-neutral-300">Empty Legs</span> with JetSteals
            </h2>
            
            <div className="h-px w-full bg-gradient-to-r from-white/10 to-transparent mb-8" />
            
            <p className="text-[14px] md:text-[15px] text-neutral-400 font-light leading-relaxed mb-6">
              Empty Legs offer great deals on private jet flights if you happen to be going where we’re flying that day. It's also a great way to try private jet travel at a much lower cost than normal – perhaps getting a group of friends together for a truly exceptional travel experience.
            </p>
            
            <p className="text-[14px] md:text-[15px] text-neutral-400 font-light leading-relaxed mb-10">
              Download the <strong className="text-white font-medium">JetSteals</strong> app to get notifications of our current empty legs at very affordable rates.
            </p>

            {/* CALL TO ACTION BUTTON - Now an active link to the App Store */}
            <a 
              href="https://apps.apple.com/us/app/jetsteals/id1078158963"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full py-4 px-8 w-fit transition-all duration-300 shadow-xl overflow-hidden"
              >
                {/* Gold reflection sweep effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#EAB308]/0 via-[#EAB308]/10 to-[#EAB308]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
                
                <Smartphone className="text-[#EAB308] w-5 h-5 relative z-10" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white relative z-10">
                  Get JetSteals App
                </span>
                <ArrowRight className="text-neutral-500 group-hover:text-white w-4 h-4 relative z-10 transition-colors duration-300 ml-2" />
              </motion.button>
            </a>
          </motion.div>


          {/* 2. RIGHT COLUMN: THE SPLIT-SCREEN DASHBOARD (Takes up 7 columns) */}
          <motion.div 
            initial={{ opacity: 0, x: 40, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative w-full lg:col-span-7 flex justify-center lg:justify-end mt-10 lg:mt-0"
          >
            {/* The Main Dark Glass Dashboard Panel */}
            <div className="relative w-full bg-neutral-900/40 backdrop-blur-3xl border border-white/5 rounded-[2rem] p-4 shadow-[0_30px_60px_rgba(0,0,0,0.8)]">
              
              {/* Flex container keeps them side-by-side on desktop, stacked on mobile */}
              <div className="flex flex-col sm:flex-row items-stretch gap-4 w-full h-full">
                
                {/* LEFT SIDE OF DASHBOARD: The Animated Map GIF */}
                <div className="relative w-full sm:w-[60%] lg:w-[65%] min-h-[250px] sm:min-h-[350px] rounded-xl bg-white flex items-center justify-center p-4 shadow-inner border border-white/10">
                  <Image
                    src="/images/Empty_Leg_GIF.gif"
                    alt="Empty Leg Flight Path Animation"
                    fill
                    className="object-contain p-4"
                    unoptimized // Crucial: Allows the GIF to play
                  />
                </div>

                {/* RIGHT SIDE OF DASHBOARD: The Static Legend PNG */}
                <div className="relative w-full sm:w-[40%] lg:w-[35%] min-h-[150px] sm:min-h-[350px] rounded-xl bg-white flex items-center justify-center p-4 shadow-inner border border-white/10">
                  <Image
                    src="/images/great-deals.png"
                    alt="Flight Path Legend Map"
                    fill
                    className="object-contain p-4 md:p-6"
                  />
                </div>

              </div>

              {/* High-end decorative gold accent corner */}
              <div className="absolute -top-px -right-px w-20 h-20 border-t border-r border-[#EAB308] rounded-tr-[2rem] opacity-50" />
            </div>
            
          </motion.div>

        </div>
      </div>
    </section>
  );
}