'use client';

import { motion } from 'framer-motion';

export default function AviationFingertips() {
  return (
    // 'py-16 md:py-24' keeps the section compact ("small and good")
    <section className="bg-white py-16 md:py-16 px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        
        {/* Animated Gold Accent Line */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "60px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true, margin: "-50px" }}
          className="h-[2px] bg-[#EAB308] mb-8"
        />
        
        {/* Main Heading */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-neutral-900 tracking-tight leading-tight"
        >
          Private Aviation at <br className="hidden sm:block" />
          <span className="text-[#EAB308] italic font-light pr-2">Your Fingertips</span>
        </motion.h2>
        
        {/* Subheading/Paragraph */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true, margin: "-50px" }}
          className="mt-6 text-base md:text-lg text-neutral-500 font-light max-w-2xl mx-auto leading-relaxed"
        >
          From last minute charter bookings to bespoke flying programs, JetSetGo offers quick and easy access to a wide range of aircraft options.
        </motion.p>

      </div>
    </section>
  );
}