'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Hero() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {/* Cinematic Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 h-full w-full object-cover opacity-90"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Subtle Dark Overlay (Lightened slightly to match the image's daytime feel) */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Text Content */}
      <div className="relative z-10 flex h-full flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-32 text-white">
        
        {/* Main Heading with Drop Shadow */}
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="max-w-6xl text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-serif tracking-tight leading-[1.1] drop-shadow-xl"
        >
          Flying Redefined <br />
          {/* Updated to a richer yellow-gold */}
          <span className="text-[#EAB308] italic">Experience the Difference</span>
        </motion.h1>

        {/* Subtitle Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
          className="mt-8 flex flex-col md:flex-row gap-6 md:items-center"
        >
          {/* Updated line to match the text color */}
          <div className="h-[2px] w-16 md:w-24 bg-[#EAB308] shadow-md"></div>
          <p className="text-base sm:text-lg md:text-xl lg:text-xl font-medium tracking-wide max-w-2xl text-white drop-shadow-md">
            Uncompromising privacy, global reach, and bespoke service. Your private jet awaits.
          </p>
        </motion.div>
        
        {/* Button - Updated to match the slate-grey translucent box from the image */}
        <Link href="/#booking">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1, ease: "easeOut" }}
                className="cursor-pointer mt-12 w-fit border border-white/60 bg-neutral-600/50 backdrop-blur-sm px-8 py-4 md:px-10 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-500 shadow-lg"
            >
                Request a Charter
            </motion.div>
        </Link>

      </div>
    </div>
  );
}