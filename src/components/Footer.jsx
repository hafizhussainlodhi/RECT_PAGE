import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-white text-slate-600">
      
      
      <div className="w-full bg-[#E6F0FA]/50 text-center py-16 px-6 border-b border-gray-100">
        <div className="max-w-4xl mx-auto space-y-3">
          <h3 className="text-3xl sm:text-4xl font-black text-[#0D1B2A] tracking-tight">
            Ready to get started?
          </h3>
          <p className="text-slate-500 text-sm sm:text-base font-medium max-w-xl mx-auto">
            Join now and unlock full access in just a few clicks.
          </p>
        </div>
      </div>

      
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 text-sm border-b border-gray-100">
        
        
        <div className="space-y-5">
          <div className="flex items-center gap-2">
            
            <span className="text-xl font-black text-[#0D1B2A] tracking-wider uppercase select-none">
              Pro<span className="text-[#4CAF50]">Longevity</span>
              <div className="text-[9px] text-[#0060B6] tracking-[0.3em] font-bold mt-[-4px]">
                — Peptides —
              </div>
            </span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
            Premium peptide collection crafted with a focus on quality, consistency, and a simple customer experience.
          </p>
          
          <div className="flex items-center gap-2.5 pt-2">
            {['facebook-f', 'instagram', 'linkedin-in'].map((icon, idx) => (
              <a 
                key={idx} 
                href="#" 
                className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-slate-400 hover:text-[#0060B6] hover:border-[#0060B6] transition-all duration-200 text-xs"
              >
                <i className={`fab fa-${icon}`}></i>
              </a>
            ))}
          </div>
        </div>

        
        <div>
          <h4 className="font-bold text-[#0D1B2A] text-base mb-5">Company</h4>
          <ul className="space-y-3 text-xs font-medium text-slate-500">
            <li><a href="#" className="hover:text-[#0060B6] transition">Home</a></li>
            <li><a href="#" className="hover:text-[#0060B6] transition">Contact Us</a></li>
            <li><a href="#" className="hover:text-[#0060B6] transition">Questionnaire</a></li>
            <li><a href="#" className="hover:text-[#0060B6] transition">My Account</a></li>
          </ul>
        </div>

        
        <div>
          <h4 className="font-bold text-[#0D1B2A] text-base mb-5">Policies</h4>
          <ul className="space-y-3 text-xs font-medium text-slate-500">
            <li><a href="#" className="hover:text-[#0060B6] transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-[#0060B6] transition">Terms of Service</a></li>
            <li><a href="#" className="hover:text-[#0060B6] transition">Disclaimer</a></li>
            <li><a href="#" className="hover:text-[#0060B6] transition">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-[#0060B6] transition">Return Policy</a></li>
          </ul>
        </div>

        
        <div className="space-y-4">
          <h4 className="font-bold text-[#0D1B2A] text-base mb-5">Get in touch</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Questions about orders, products, or support? Reach out and our team will help you with the next step.
          </p>
          <div className="space-y-2 pt-1 text-xs font-medium text-slate-600">
            <a href="tel:+15552400188" className="flex items-center gap-2 hover:text-[#0060B6] transition">
              <span className="text-sm text-[#0060B6]">📞</span> +1 (555) 240-0188
            </a>
            <a href="mailto:info@gmail.com" className="flex items-center gap-2 hover:text-[#0060B6] transition">
              <span className="text-sm text-[#0060B6]">✉</span> info@gmail.com
            </a>
          </div>
        </div>

      </div>

      
      <div className="w-full bg-white py-8 text-center text-xs font-medium text-gray-400">
        © 2026 Peptide. All rights reserved.
      </div>

    </footer>
  );
}