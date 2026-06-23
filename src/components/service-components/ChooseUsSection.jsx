import React from 'react';
import { motion } from 'framer-motion';

export default function WhyChooseUs() {
  const advantages = [
    "Healthcare-focused specialization", "Premium quality fabrics", 
    "Superior comfort and durability", "Custom branding and personalization", 
    "Consistent product quality", "Reliable delivery schedules", 
    "Responsive customer support", "Compliance-driven manufacturing"
  ];

  const values = [
    { title: "Quality First", text: "We are committed to maintaining the highest standards in every product we manufacture. Quality is embedded in every process—from raw material selection to final delivery." },
    { title: "Customer Commitment", text: "Our customers are at the center of everything we do. We believe in building long-term relationships through transparency, reliability, and responsive service." },
    { title: "Innovation", text: "We continuously explore new technologies, materials, and manufacturing techniques to improve product performance and meet emerging industry requirements." },
    { title: "Integrity", text: "We conduct our business with honesty, accountability, and ethical practices, ensuring trust and confidence among our stakeholders." },
    { title: "Sustainability", text: "We recognize our responsibility toward the environment and strive to adopt sustainable manufacturing practices that reduce waste and promote resource efficiency." }
  ];

  const strengths = [
    "Advanced production infrastructure", "Skilled and experienced workforce", 
    "Quality-focused manufacturing processes", "Custom design and development capabilities", 
    "Efficient supply chain management", "Timely delivery and customer support", 
    "Scalable production capacity"
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#ffffff] text-[#031273] font-sans selection:bg-[#f45e2e] selection:text-[#ffffff] overflow-x-hidden antialiased">
      
      {/* RAW INDUSTRIAL BACKGROUND DECAL LAYER */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.02] bg-[radial-gradient(#031273_1px,transparent_1px)] [background-size:32px_32px]" />

      {/* =========================================================================
          SECTION 1: HERO PERSPECTIVE (Why Lakshaka Tex LLP)
          ========================================================================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#f45e2e] block mb-3">
            Value Definition
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[#031273] leading-none uppercase">
            Why Choose Us <br />
            <span className="text-transparent bg-clip-text bg-[#F9A825]">
              Why Lakshaka Tex LLP
            </span>
          </h1>
          <div className="h-[2px] w-12 bg-[#F9A825] mt-6" />
        </div>
        
        <div className="lg:col-span-7 lg:pl-12">
          <p className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight leading-snug text-[#031273]">
            Healthcare professionals deserve apparel that performs as hard as they do. We combine industry expertise, premium materials, and precision manufacturing to deliver products that meet the demands of modern healthcare environments.
          </p>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: THE LAKSHAKA ADVANTAGE (Dual-Axis Chevron Track Grid)
          ========================================================================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20 border-t border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#031273]/10 pb-4 mb-12">
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#031273]">
            The Lakshaka Advantage
          </h2>
          <span className="text-xs font-mono font-bold tracking-widest text-[#031273]/40 mt-2 sm:mt-0 uppercase">
            Our clients benefit from:
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {advantages.map((item, index) => (
            <div key={index} className="flex items-center gap-4 py-4 border-b border-gray-100 group hover:border-[#031273] transition-colors duration-200">
              <span className="text-xs font-mono font-bold text-[#F9A825]">
                0{index + 1}
              </span>
              <p className="text-base font-bold tracking-tight text-[#031273] group-hover:text-[#f45e2e] transition-colors duration-200">
                {item}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: EDITORIAL ROW SPLITS (What Sets Us Apart & Trusted for Quality)
          ========================================================================= */}
      <section className="relative z-10 w-full bg-gray-50/60 border-t border-b border-gray-100 py-24 space-y-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#f45e2e]">
              What Sets Us Apart
            </h2>
            <div className="h-[1px] w-8 bg-[#f45e2e] mt-3" />
          </div>
          <div className="lg:col-span-8 lg:pl-12">
            <p className="text-lg sm:text-xl font-medium text-[#031273]/90 leading-relaxed">
              Unlike general textile manufacturers, Lakshaka Tex LLP focuses specifically on medical healthcare and life sciences apparel. This specialization allows us to understand the unique challenges of healthcare environments and develop products that address real-world needs.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-12 border-t border-gray-200/60">
          <div className="lg:col-span-4 lg:order-last lg:text-right">
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#031273]">
              Trusted for Quality & Reliability
            </h2>
            <div className="h-[1px] w-8 bg-[#031273] mt-3 lg:ml-auto" />
          </div>
          <div className="lg:col-span-8 lg:pr-12">
            <p className="text-lg sm:text-xl font-medium text-[#031273]/90 leading-relaxed">
              Healthcare institutions trust Lakshaka Tex LLP because our products consistently deliver the performance, comfort, and durability required in demanding medical settings. We maintain strict quality standards to ensure reliability in every garment we produce.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: CORE VALUES (Z-Axis Matrix Multi-Panel Grid)
          ========================================================================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24 space-y-12">
        <div className="border-b border-[#031273]/10 pb-4">
          <h3 className="text-xs uppercase tracking-[0.4em] font-extrabold text-[#031273]">
            Our Core Values
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, idx) => (
            <div
              key={idx}
              className="bg-[#ffffff] border border-[#031273]/10 p-8 flex flex-col justify-between group transition-all duration-300 hover:border-[#031273]"
            >
              <div>
                <h4 className="text-xl font-black uppercase tracking-tight text-[#031273] mb-4 group-hover:text-[#f45e2e] transition-colors duration-200">
                  {value.title}
                </h4>
                <p className="text-sm text-[#031273]/80 font-medium leading-relaxed">
                  {value.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: MANUFACTURING EXCELLENCE (Industrial Structural Banner Frame)
          ========================================================================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24 border-t border-[#031273]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#f45e2e] block mb-3">
              Production Capabilities
            </span>
            <h2 className="text-4xl font-black tracking-tight text-[#031273] leading-none uppercase">
              Manufacturing <br />Excellence
            </h2>
            <p className="text-sm text-[#031273]/70 font-medium leading-normal mt-6">
              Our manufacturing capabilities are supported by modern production processes, skilled professionals, and stringent quality control systems.
            </p>
          </div>

          <div className="lg:col-span-8 bg-[#031273] text-white p-8 sm:p-12 md:p-16 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-full h-[3px] bg-gradient-to-r from-[#f45e2e] via-[#F9A825] to-[#031273]" />
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-base font-semibold tracking-tight border-b border-white/10 pb-8">
                {strengths.map((strength, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-[#f45e2e] shrink-0" />
                    <p>{strength}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4 space-y-4">
                <p className="text-lg font-medium text-white/90 leading-relaxed max-w-xl">
                  Every product is crafted with precision and attention to detail to ensure superior performance and long-lasting value.
                </p>
                <p className="text-xl sm:text-2xl font-black tracking-tight uppercase text-[#F9A825] leading-tight pt-4 border-t border-white/10">
                  Excellence You Can Depend On
                </p>
                <p className="text-sm text-white/70 font-normal leading-relaxed">
                  At Lakshaka Tex LLP, we are committed to advancing healthcare through innovative textile solutions. By combining quality craftsmanship, industry expertise, and customer-focused service, we help healthcare professionals stay protected, comfortable, and ready to perform their best every day.
                </p>
              </div>
            </div>

            {/* Behind Structural Canvas Element */}
            <div className="absolute -bottom-8 -left-6 text-[10rem] font-bold text-white/[0.015] select-none pointer-events-none font-sans">
              FABRIC
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}