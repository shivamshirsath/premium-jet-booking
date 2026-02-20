'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Users, Star, Map, Gauge } from 'lucide-react';

const fleetData = [
  {
    id: 'large-jet',
    name: 'Large Jet',
    description: "These very successful aircraft, typically carrying up to 15 passengers, offer a whole new level of range, comfort and capability from the aircraft types we have looked at so far.",
    capacity: "10-15 passengers",
    amenities: "On board dining area, sleeping quarters, high spec electronics",
    range: "7,000+ miles",
    speed: "480-560 mph",
    image: "/images/fleet-large-jet.jpg",
  },
  {
    id: 'super-midsize',
    name: 'Super MidSize Jet',
    description: "Tremendously popular in terms of size, these jets offer a highly desirable large cabin feel but have lower operating costs than their heavier counterparts.",
    capacity: "8-10 passengers",
    amenities: "Luxurious, with room for passengers and baggage",
    range: "3,400-3,600 miles",
    speed: "490-590 mph",
    image: "/images/fleet-super-midsize.jpg",
  },
  {
    id: 'midsize-jet',
    name: 'MidSize Jet',
    description: "This category emerged to accommodate transcontinental flight for larger groups of passengers (5 to 10) and therefore cabin height, width and comfort are improved.",
    capacity: "5-10 passengers",
    amenities: "Pressurized cabin, two pilots, lavatory, in-flight workspace",
    range: "2,000-3,000 miles",
    speed: "430-480 mph",
    image: "/images/fleet-midsize.jpg",
  },
  {
    id: 'light-jet',
    name: 'Light Jet',
    description: "This broad category typically offers less range than most larger jet types and typically suits owners who need transportation for short missions for six-to-eight passengers.",
    capacity: "6-8 passengers",
    amenities: "Reclining seats, air conditioning, some electronics",
    range: "1,500 miles",
    speed: "400-450 mph",
    image: "/images/fleet-light-jet.jpg",
  },
  {
    id: 'turboprop',
    name: 'Turboprop',
    description: "Turboprop aircraft have one or more gas-turbine engines connected to a gearbox that turns the propeller(s), to move the aircraft on the ground and through the air.",
    capacity: "6-8 passengers",
    amenities: "Normal seats, air conditioning, some electronics",
    range: "600-1000 miles",
    speed: "400-450 mph",
    image: "/images/fleet-turboprop.jpg",
  },
  {
    id: 'airliner',
    name: 'Airliner',
    description: "The largest of our aircraft types, airliners offer inflight passenger environments closer to living spaces and conference rooms than conventional cabins.",
    capacity: "15-25 passengers",
    amenities: "Conference rooms, offices, full-service galley, suites",
    range: "6,700+ miles",
    speed: "500-560 mph",
    image: "/images/fleet-airliner.jpg",
  },
  {
    id: 'helicopter',
    name: 'Helicopter',
    description: "Experience unmatched speed, comfort, and performance with the Agusta AW109 Grand. Designed for luxury, efficiency, and quick city-to-city transfers.",
    capacity: "3-6 passengers",
    amenities: "Spacious quiet cabin, ideal for corporate travel",
    range: "350-500 miles",
    speed: "100-150 mph",
    image: "/images/fleet-helicopter.jpg",
  }
];

export default function OurFleet() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(0); 
  const activeFleet = fleetData[activeIdx];

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setActiveIdx((prev) => {
      let nextIndex = prev + newDirection;
      if (nextIndex < 0) nextIndex = fleetData.length - 1;
      if (nextIndex >= fleetData.length) nextIndex = 0;
      return nextIndex;
    });
  };

  // HIGH-PERFORMANCE VARIANTS: No blur(), optimized transform scale.
  const variants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? 120 : -120, 
      scale: 0.95, 
    }),
    center: {
      opacity: 1,
      x: 0,
      scale: 1,
      y: [0, -8, 0] // Reduced the float distance slightly to make it smoother
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: dir < 0 ? 120 : -120, 
      scale: 1.05,
    })
  };

  return (
    <section 
      id="fleet" 
      className="relative w-full py-16 lg:py-20 overflow-hidden bg-[url('/images/fleet-bg.jpg')] bg-cover bg-center bg-fixed border-y border-white/5"
    >
      
      {/* LUXURY OVERLAYS */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_50%,_rgba(255,255,255,0.03)_0%,_transparent_60%)] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-[95rem] mx-auto px-6 md:px-12 lg:px-16 relative flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 z-10">
        
        {/* 1. THE CINEMATIC STAGE (Hardware Accelerated) */}
        <div className="relative w-full lg:w-[60%] h-[260px] sm:h-[350px] lg:h-[420px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={activeFleet.id}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ 
                x: { type: "spring", stiffness: 300, damping: 30 }, // Using a spring physics model is smoother than ease
                opacity: { duration: 0.3 }, // Faster opacity fade prevents ghosting
                y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
              }}
              // --- PERFORMANCE OPTIMIZED GESTURES ---
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.05} // Tighter rubber-band effect prevents dragging it off-screen too far
              onDragEnd={(e, { offset }) => {
                const swipeThreshold = 40; 
                if (offset.x < -swipeThreshold) paginate(1); 
                else if (offset.x > swipeThreshold) paginate(-1); 
              }}
              // willChange tells the browser to dedicate GPU memory to this element NOW
              style={{ touchAction: 'pan-y', willChange: 'transform, opacity' }} 
              className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
            >
              <Image
                src={activeFleet.image}
                alt={activeFleet.name}
                fill
                className="object-contain object-center drop-shadow-[0_15px_35px_rgba(0,0,0,0.8)] pointer-events-none" // Reduced drop shadow complexity slightly
                quality={100}
                priority
              />
            </motion.div>
          </AnimatePresence>
          
          <div className="absolute bottom-0 w-3/4 h-1/4 bg-[radial-gradient(ellipse_at_center,_rgba(234,179,8,0.08),_transparent_70%)] blur-2xl pointer-events-none" />
        </div>

        {/* 2. THE OBSIDIAN DATA CARD */}
        <div className="relative w-full lg:w-[40%] z-20">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={`info-${activeFleet.id}`}
              custom={direction}
              variants={{
                enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 30 : -30 }),
                center: { opacity: 1, x: 0 },
                exit: (dir: number) => ({ opacity: 0, x: dir < 0 ? 30 : -30 })
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeOut" }} // Faster card transition
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.05}
              onDragEnd={(e, { offset }) => {
                if (offset.x < -40) paginate(1);
                else if (offset.x > 40) paginate(-1);
              }}
              style={{ touchAction: 'pan-y', willChange: 'transform, opacity' }} 
              className="bg-neutral-900/50 backdrop-blur-2xl border border-white/5 rounded-[2rem] p-8 lg:p-10 w-full shadow-[0_0_80px_rgba(0,0,0,0.8)] cursor-grab active:cursor-grabbing"
            >
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[#EAB308] text-[9px] tracking-[0.4em] uppercase font-bold mb-3 block"
              >
                The Fleet Portfolio
              </motion.span>
              
              <h3 className="text-3xl lg:text-4xl font-serif text-white font-bold mb-4 tracking-tight leading-tight">
                {activeFleet.name}
              </h3>
              
              <p className="text-[13px] text-gray-400 font-light leading-relaxed mb-6 italic border-l border-[#EAB308]/30 pl-5">
                {activeFleet.description}
              </p>

              {/* TECHNICAL SPECS */}
              <div className="space-y-5 pointer-events-none">
                <div className="flex items-center gap-5 group">
                  <div className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-[#EAB308] transition-all duration-500 shadow-xl">
                    <Users strokeWidth={1.5} className="w-[18px] h-[18px]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-gray-500 font-bold mb-0.5">Configuration</span>
                    <span className="text-[13px] text-white font-medium tracking-wide">{activeFleet.capacity}</span>
                  </div>
                </div>

                <div className="flex items-center gap-5 group">
                  <div className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-[#EAB308] transition-all duration-500 shadow-xl">
                    <Star strokeWidth={1.5} className="w-[18px] h-[18px]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-gray-500 font-bold mb-0.5">Bespoke Amenities</span>
                    <span className="text-[13px] text-white font-medium tracking-wide leading-snug">{activeFleet.amenities}</span>
                  </div>
                </div>

                <div className="flex items-center gap-5 group">
                  <div className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-[#EAB308] transition-all duration-500 shadow-xl">
                    <Map strokeWidth={1.5} className="w-[18px] h-[18px]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-gray-500 font-bold mb-0.5">Max Range</span>
                    <span className="text-[13px] text-white font-medium tracking-wide">{activeFleet.range}</span>
                  </div>
                </div>

                <div className="flex items-center gap-5 group">
                  <div className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-[#EAB308] transition-all duration-500 shadow-xl">
                    <Gauge strokeWidth={1.5} className="w-[18px] h-[18px]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-gray-500 font-bold mb-0.5">Cruise Speed</span>
                    <span className="text-[13px] text-white font-medium tracking-wide">{activeFleet.speed}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* 3. NAVIGATION PILL */}
      <div className="w-full max-w-[95rem] mx-auto px-6 mt-12 lg:mt-16 flex justify-center lg:justify-start lg:px-16 z-30 relative">
        <div className="bg-neutral-900/60 backdrop-blur-xl border border-white/5 rounded-full p-1.5 flex items-center gap-1 shadow-2xl overflow-x-auto hide-scrollbar snap-x snap-mandatory">
          {fleetData.map((fleet, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={fleet.id}
                onClick={() => {
                  setDirection(idx > activeIdx ? 1 : -1);
                  setActiveIdx(idx);
                }}
                className={`relative flex items-center justify-center shrink-0 px-6 py-2.5 rounded-full transition-all duration-500 snap-center group overflow-hidden`}
              >
                <span className={`relative z-10 text-[9.5px] font-black uppercase tracking-[0.2em] whitespace-nowrap transition-colors duration-300 ${
                  isActive ? "text-black" : "text-gray-400 group-hover:text-white"
                }`}>
                  {fleet.name}
                </span>
                
                {isActive && (
                  <motion.div 
                    layoutId="activePill"
                    className="absolute inset-0 bg-[#EAB308] shadow-[0_0_20px_rgba(234,179,8,0.4)]"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }} // Snappier pill animation
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

    </section>
  );
}