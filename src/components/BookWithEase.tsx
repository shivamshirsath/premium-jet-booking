'use client';

import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import { FileSearch, IndianRupee, CalendarCheck, ArrowRight } from 'lucide-react';

export default function BookWithEase() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
  };

  return (
    <section className="relative py-16 sm:py-24 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-24 bg-white text-neutral-900 overflow-hidden">
      
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 md:-mr-40 md:-mt-40 md:w-96 md:h-96 rounded-full bg-[#EAB308]/5 blur-[80px] md:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 lg:gap-20 items-center relative z-10">
        
        {/* LEFT SIDE: Typography & Timeline Steps */}
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
            className="mb-10 lg:mb-14 text-center lg:text-left"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-[4rem] font-serif font-bold tracking-tight mb-4 lg:mb-6 leading-tight">
              Book With <span className="text-[#EAB308] italic pr-2">Ease</span>
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-neutral-500 font-light max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Book and fly anywhere in the world with access to one of the largest private jet marketplaces in India.
            </p>
          </motion.div>

          {/* The Timeline Container */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="relative flex flex-col gap-4 sm:gap-6"
          >
            {/* The subtle vertical connecting line */}
            <div className="absolute left-[2.2rem] top-8 bottom-8 w-[1px] bg-gradient-to-b from-[#EAB308]/50 via-neutral-200 to-transparent hidden md:block" />

            {/* Step 1: Enquire */}
            <motion.div variants={itemVariants} className="relative group cursor-pointer lg:cursor-default active:scale-[0.98] transition-transform">
              <div className="p-4 sm:p-6 rounded-2xl transition-all duration-500 lg:hover:bg-white lg:hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:hover:-translate-y-1 flex gap-5 sm:gap-6 items-start z-10 bg-transparent">
                <div className="relative flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-neutral-100 bg-white shadow-sm flex items-center justify-center lg:group-hover:border-[#EAB308]/50 lg:group-hover:shadow-[#EAB308]/20 lg:group-hover:shadow-lg transition-all duration-500 z-10">
                  <FileSearch size={20} className="text-neutral-400 lg:group-hover:text-[#EAB308] transition-colors duration-500 sm:w-[22px] sm:h-[22px]" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2 tracking-wide text-neutral-800 lg:group-hover:text-black transition-colors">Enquire</h3>
                  <p className="text-neutral-500 text-sm sm:text-base leading-relaxed max-w-sm lg:group-hover:text-neutral-600 transition-colors">
                    We prioritize listening to you before crafting great deals and personalized flight plans.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Step 2: Quote */}
            <motion.div variants={itemVariants} className="relative group cursor-pointer lg:cursor-default active:scale-[0.98] transition-transform">
              <div className="p-4 sm:p-6 rounded-2xl transition-all duration-500 lg:hover:bg-white lg:hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:hover:-translate-y-1 flex gap-5 sm:gap-6 items-start z-10 bg-transparent">
                <div className="relative flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-neutral-100 bg-white shadow-sm flex items-center justify-center lg:group-hover:border-[#EAB308]/50 lg:group-hover:shadow-[#EAB308]/20 lg:group-hover:shadow-lg transition-all duration-500 z-10">
                  <IndianRupee size={20} className="text-neutral-400 lg:group-hover:text-[#EAB308] transition-colors duration-500 sm:w-[22px] sm:h-[22px]" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2 tracking-wide text-neutral-800 lg:group-hover:text-black transition-colors">Quote</h3>
                  <p className="text-neutral-500 text-sm sm:text-base leading-relaxed max-w-sm lg:group-hover:text-neutral-600 transition-colors">
                    We precisely customize quotations to match your specifications, ensuring transparent dealings.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Step 3: Book */}
            <motion.div variants={itemVariants} className="relative group cursor-pointer lg:cursor-default active:scale-[0.98] transition-transform">
              <div className="p-4 sm:p-6 rounded-2xl transition-all duration-500 lg:hover:bg-white lg:hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:hover:-translate-y-1 flex gap-5 sm:gap-6 items-start z-10 bg-transparent">
                <div className="relative flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-neutral-100 bg-white shadow-sm flex items-center justify-center lg:group-hover:border-[#EAB308]/50 lg:group-hover:shadow-[#EAB308]/20 lg:group-hover:shadow-lg transition-all duration-500 z-10">
                  <CalendarCheck size={20} className="text-neutral-400 lg:group-hover:text-[#EAB308] transition-colors duration-500 sm:w-[22px] sm:h-[22px]" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2 tracking-wide text-neutral-800 lg:group-hover:text-black transition-colors">Book</h3>
                  <p className="text-neutral-500 text-sm sm:text-base leading-relaxed max-w-sm lg:group-hover:text-neutral-600 transition-colors">
                    We offer an easy booking experience with a variety of aircraft and services for every trip.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* RIGHT SIDE: App Display with Magic Aura */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewport={{ once: true, margin: "-50px" }}
          className="relative w-full h-[350px] sm:h-[450px] md:h-[500px] lg:h-[650px] flex items-center justify-center lg:justify-end mt-8 lg:mt-0"
        >
          {/* 1. The Spinning Magic Aura */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] lg:w-[70%] lg:h-[70%] bg-gradient-to-tr from-[#EAB308]/20 to-neutral-300/20 rounded-full blur-[40px] lg:blur-[60px] pointer-events-none"
          />

          {/* 2. The Floating Image */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            whileInView={{ y: [0, -20, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-full h-full max-w-[280px] sm:max-w-md lg:max-w-xl z-20"
          >
            <Image
              src="/images/image2.jpg"
              alt="JetSetGo App Booking Screens"
              fill
              className="object-contain drop-shadow-2xl"
              sizes="(max-width: 768px) 100vw, 50vw"
              quality={100}
              priority
            />
          </motion.div>

          {/* 3. Floating App Store Badge - NOW A WORKING LINK! */}
          <motion.a 
            href="https://apps.apple.com/us/app/jetsetgo-private-jets/id1161115527"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            viewport={{ once: true }}
            className="absolute bottom-4 sm:bottom-10 right-4 sm:right-10 lg:right-10 bg-white/95 backdrop-blur-md border border-neutral-100 shadow-xl rounded-full px-5 sm:px-6 py-2.5 sm:py-3 flex items-center gap-2 sm:gap-3 cursor-pointer hover:bg-neutral-900 hover:text-white active:scale-95 transition-all duration-300 z-30 group"
          >
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest">Get The App</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}