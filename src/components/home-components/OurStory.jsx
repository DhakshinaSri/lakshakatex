import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function OurStory() {
  // Explicit structural hooks for scroll tracking boundaries
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  const row3Ref = useRef(null);
  const row4Ref = useRef(null);

  // Offset configurations tracking entry and exits cleanly
  const scroll1 = useScroll({ target: row1Ref, offset: ["start end", "end start"] });
  const scroll2 = useScroll({ target: row2Ref, offset: ["start end", "end start"] });
  const scroll3 = useScroll({ target: row3Ref, offset: ["start end", "end start"] });
  const scroll4 = useScroll({ target: row4Ref, offset: ["start end", "end start"] });

  // Tightened motion translation range so layers shift smoothly without creating huge empty gaps
  const rawY1 = useTransform(scroll1.scrollYProgress, [0, 1], [-30, 30]);
  const rawY2 = useTransform(scroll2.scrollYProgress, [0, 1], [20, -20]);
  const rawY3 = useTransform(scroll3.scrollYProgress, [0, 1], [-25, 25]);
  const rawY4 = useTransform(scroll4.scrollYProgress, [0, 1], [15, -15]);

  // Smooth out physics jitter with interpolation springs
  const springConfig = { stiffness: 90, damping: 22, mass: 0.4 };
  const y1 = useSpring(rawY1, springConfig);
  const y2 = useSpring(rawY2, springConfig);
  const y3 = useSpring(rawY3, springConfig);
  const y4 = useSpring(rawY4, springConfig);

  return (
    // Fixed: Reduced macro section padding from py-40 down to responsive, tighter spacing constraints
    <section className="relative w-full bg-white text-[#031273] font-sans overflow-x-hidden antialiased py-12 sm:py-16 md:py-20 border-t border-gray-100 z-30">
      {/* Fixed: Reduced massive vertical element spacing from space-y-44 down to space-y-12 sm:space-y-16 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 space-y-12 sm:space-y-16 md:space-y-20">
        
        {/* ROW 1: THE FOUNDATION ORIGIN */}
        {/* Fixed: Stripped out min-h-[200px] layout blocks that stretched components artificially */}
        <div ref={row1Ref} className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24 pb-2 lg:pb-0">
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#031273]">
              Our Story
            </h2>
            <div className="h-[2px] w-12 bg-[#F9A825] mt-2 sm:mt-3" />
          </div>
          
          <motion.div 
            style={{ y: y1 }}
            className="lg:col-span-8 will-change-transform"
          >
            <p className="text-lg sm:text-xl md:text-2xl font-bold leading-snug text-[#031273] tracking-tight">
              Lakshaka Tex LLP was established with a clear vision: to become a trusted partner in the healthcare and life sciences textile industry by delivering specialized medical apparel solutions that meet the highest standards of quality, safety, and performance.
            </p>
          </motion.div>
        </div>

        {/* ROW 2: THE PRODUCT EVOLUTION */}
        <div ref={row2Ref} className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
          <div className="lg:col-span-4 lg:order-last lg:text-right lg:sticky lg:top-24 pb-2 lg:pb-0">
          </div>
          
          <motion.div 
            style={{ y: y2 }}
            className="lg:col-span-8 will-change-transform"
          >
            <p className="text-base sm:text-lg text-[#031273]/80 font-medium leading-normal tracking-tight">
              Recognizing the critical role that healthcare clothing plays in professional environments, we focused our expertise on developing garments that provide protection, comfort, durability, and compliance for healthcare workers and institutions. From medical scrubs and doctor coats to laboratory apparel and customized healthcare uniforms, every product is designed with the needs of healthcare professionals in mind.
            </p>
          </motion.div>
        </div>

        {/* ROW 3: THE COMMITMENT UNIFORM */}
        <div ref={row3Ref} className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24 pb-2 lg:pb-0">
          </div>
          
          <motion.div 
            style={{ y: y3 }}
            className="lg:col-span-8 will-change-transform"
          >
            <p className="text-base sm:text-lg text-[#031273]/80 font-medium leading-normal tracking-tight">
              Our journey has been driven by a commitment to innovation, precision manufacturing, and continuous improvement. By combining premium materials, advanced production processes, and stringent quality control measures, we ensure that every garment reflects our dedication to excellence.
            </p>
          </motion.div>
        </div>

        {/* ROW 4: PRESENT & HORIZON REACH */}
        <div ref={row4Ref} className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start border-t border-gray-100 pt-10 sm:pt-14 md:pt-16">
          <div className="lg:col-span-4 lg:sticky lg:top-24 pb-2 lg:pb-0">
            <span className="text-sm font-mono font-bold tracking-[0.3em] text-[#031273]/40 uppercase">
              LAKSHAKA TODAY
            </span>
          </div>
          
          <motion.div 
            style={{ y: y4 }}
            className="lg:col-span-8 space-y-4 will-change-transform"
          >
            <p className="text-base sm:text-lg md:text-xl font-extrabold leading-snug uppercase text-[#031273] tracking-tight">
              Today, Lakshaka Tex LLP proudly serves hospitals, healthcare providers, diagnostic centers, laboratories, pharmaceutical companies, and life sciences organizations, helping them create safer, more comfortable, and more professional working environments.
            </p>
            <p className="text-base sm:text-lg text-[#031273]/70 font-medium leading-normal max-w-2xl">
              As we continue to grow, our focus remains unchanged—supporting healthcare professionals with reliable apparel solutions that inspire confidence, comfort, and performance every day.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}