'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function FeaturedImage() {
  return (
    // We removed the fixed heights (h-[70vh]) and let it scale naturally
    <section className="relative w-full bg-neutral-900 border-y border-neutral-800 flex justify-center">
      
      <motion.div
        // A clean, simple fade-in as the user scrolls down
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true, margin: "-50px" }}
        className="w-full max-w-[1920px] relative"
      >
        {/* Using width and height here tells Next.js the 'aspect ratio' of the banner. 
          The 'w-full h-auto' classes ensure it shrinks perfectly on mobile without cropping!
        */}
        <Image
          src="/images/image1.jpg"
          alt="Best NSOP 2026 - Wings India"
          width={1920}
          height={450} 
          className="w-full h-auto object-contain md:object-cover"
          sizes="100vw"
          quality={100}
        />
      </motion.div>

    </section>
  );
}