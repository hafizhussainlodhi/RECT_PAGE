import React from 'react';

export default function Hero() {
  return (
    <section className="w-full bg-[#FCFDFE] py-12 lg:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        
        <div className="lg:col-span-6 space-y-6 z-10">
          
          <span className="inline-flex items-center gap-1.5 bg-[#E6F0FA] text-[#0060B6] text-[11px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
            ✦ Advanced Peptide Research Collection
          </span>
          
          
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black text-[#0D1B2A] leading-[1.1] tracking-tight">
            Peptides For <br />
            <span className="text-[#0060B6]">
              Recovery & Performance.
            </span>
          </h1>
          
          
          <p className="text-[#4A5568] text-sm sm:text-base max-w-xl leading-relaxed">
            Discover a powerful collection of high-research peptides including <strong className="text-slate-900 font-bold">BPC-157, TB-500, Ipamorelin, and Tirzepatide</strong>. Manufactured for advanced research, recovery support, metabolism, longevity, and performance optimization.
          </p>

          
          <div className="pt-2">
            <button className="bg-[#0060B6] hover:bg-blue-700 text-white font-bold text-sm px-8 py-3.5 rounded-lg shadow-md shadow-blue-100 transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer">
              Contact Us
            </button>
          </div>

          
          <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-8 max-w-md border-t border-gray-100">
            {[
              { value: "99%", label: "Purity Assured" },
              { value: "Lab", label: "Research Grade" },
              { value: "Fast", label: "Global Delivery" }
            ].map((stat, i) => (
              <div key={i} className="space-y-0.5">
                <div className="text-2xl sm:text-3xl font-black text-[#0D1B2A]">{stat.value}</div>
                <div className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        
        <div className="lg:col-span-6 flex justify-center lg:justify-end relative mt-8 lg:mt-0">
          
          
          <div className="w-full max-w-[460px] bg-white rounded-3xl p-5 border border-gray-100/80 shadow-[0_20px_50px_rgba(0,96,182,0.06)] relative group">
            
            
            <div className="absolute -top-4 -right-2 bg-white px-4 py-2 rounded-xl shadow-lg border border-gray-50 text-right z-20">
              <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Featured</div>
              <div className="text-xs font-black text-[#0D1B2A]">BPC-157</div>
            </div>
            
            
            <div className="w-full aspect-square rounded-2xl overflow-hidden bg-[#F8FAFC] border border-gray-50 flex items-center justify-center relative">
              <img 
                src="https://peptide-therapy.netlify.app/assets/hero.png" 
                alt="Premium Vials Combo Pack Set" 
                className="object-cover w-full h-full transform transition-transform duration-500 group-hover:scale-102"
              />
            </div>

            
            <div className="pt-5 px-1 space-y-1">
              <h3 className="font-black text-slate-900 text-base">
                Premium Research Peptides
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Designed for advanced research, wellness, and performance studies.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}