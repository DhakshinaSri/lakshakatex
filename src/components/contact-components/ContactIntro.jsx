import React from "react";
import { Mail, MapPin, Clock } from "lucide-react";
import ContactForm from "@/components/contact-components/ContactForm";

export default function ContactIntro() {
  return (
    <section className="py-24 bg-[#ffffff] overflow-hidden selection:bg-[#f45e2e] selection:text-[#ffffff] relative z-10">
      
      {/* RAW INDUSTRIAL BACKGROUND LAYER */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.02] bg-[radial-gradient(#031273_1px,transparent_1px)] [background-size:32px_32px]" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16 px-6 md:px-12 relative z-10">

        {/* Left Content Column */}
        <div className="lg:col-span-2 flex flex-col justify-center">

          {/* Premium Corporate Tag */}
          <div className="inline-flex items-center gap-3 px-4 py-1.5 border border-[#031273]/20 bg-[#ffffff] text-[#031273] text-[10px] font-bold uppercase tracking-[0.3em] mb-8 shadow-sm w-fit">
            <span className="w-1.5 h-1.5 bg-[#f45e2e] animate-pulse inline-block" />
            Reach Us
          </div>

          {/* High-Contrast Heading */}
          <h2 className="text-4xl font-black tracking-tight text-[#031273] leading-[1.05] mb-6 uppercase">
            Partner With {" "}
            <span className="text-transparent bg-clip-text bg-[#F9A825]">
              Lakshaka Tex LLP
            </span>
          </h2>

          {/* Clean Asymmetric Divider Line */}
          <div className="w-16 h-0.5 bg-[#f45e2e] mb-8"></div>

          {/* Strict Provided Content Narrative Description */}
          <p className="text-[#031273]/80 text-base leading-relaxed font-medium mb-12 max-w-lg">
            Whether you need custom uniform programs, fabric selection support, specialized healthcare clothing solutions, or apparel manufacturing consultation, our team is ready to assist you.
          </p>

          {/* Structural Contact Cards Array */}
          <div className="space-y-4">
            
            {/* Identity & Email Connection Node */}
            <div className="flex items-start gap-4 p-5 border border-[#031273]/10 bg-[#ffffff] hover:border-[#f45e2e] transition-all duration-300 group">
              <div className="w-11 h-11 bg-[#ffffff] border border-[#031273]/10 flex items-center justify-center text-[#031273] group-hover:bg-[#031273] group-hover:text-[#ffffff] transition-all duration-300 flex-shrink-0">
                <Mail size={18} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#031273]/40 mb-1">
                  Communication
                </p>
                <p className="font-bold text-[#031273] text-base font-sans break-all">
                  info@lakshaka.in
                </p>
              </div>
            </div>

            {/* Address Card Node */}
            <div className="flex items-start gap-4 p-5 border border-[#031273]/10 bg-[#ffffff] hover:border-[#031273] transition-all duration-300 group">
              <div className="w-11 h-11 bg-[#ffffff] border border-[#031273]/10 flex items-center justify-center text-[#031273] group-hover:bg-[#031273] group-hover:text-[#ffffff] transition-all duration-300 flex-shrink-0">
                <MapPin size={18} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#031273]/40 mb-1">
                  Location
                </p>
                <p className="font-bold text-[#031273] text-sm leading-relaxed font-sans">
                  Lakshaka Tex LLP, India
                </p>
              </div>
            </div>

            {/* Business Operational Time System */}
            <div className="flex items-start gap-4 p-5 border border-[#031273]/10 bg-[#ffffff] hover:border-[#031273] transition-all duration-300 group">
              <div className="w-11 h-11 bg-[#ffffff] border border-[#031273]/10 flex items-center justify-center text-[#031273] group-hover:bg-[#031273] group-hover:text-[#ffffff] transition-all duration-300 relative flex-shrink-0">
                <Clock size={18} />
                <div className="absolute top-0 right-0 w-2 h-2 rounded-full bg-[#f45e2e] animate-pulse" />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#031273]/40 mb-1">
                  Business Hours
                </p>

                <div className="space-y-0.5">
                  <p className="font-bold text-[#031273] text-sm font-sans">
                    Monday – Saturday
                  </p>
                  <p className="text-[#031273]/80 text-xs font-bold tracking-wider">
                    09:00 AM – 06:00 PM
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Concluding Structural Mission Tagline */}
          <div className="mt-10 pt-6 border-t border-[#031273]/10">
            <p className="text-[11px] uppercase tracking-widest text-[#f45e2e] font-bold">
              Specialized Medical Textiles. Innovative Healthcare Apparel. Global Trust.
            </p>
          </div>

        </div>

        {/* Right Contact Form Column Area */}
        <div className="lg:col-span-3 flex items-center">
          <div className="w-full bg-[#ffffff] border border-[#031273]/15 shadow-2xl p-1 rounded-none">
            <ContactForm />
          </div>
        </div>

      </div>
    </section>
  );
}