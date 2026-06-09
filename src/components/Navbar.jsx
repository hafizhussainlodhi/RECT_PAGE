import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className="w-full sticky top-0 z-50 shadow-sm transition-all duration-300">
      
  
      <div 
        className={`w-full bg-[#0060B6] text-white text-xs transition-all duration-300 ease-in-out overflow-hidden ${
          isScrolled ? 'h-0 opacity-0' : 'h-10 opacity-100'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-6 md:px-12 flex items-center justify-between">
      
          <div className="flex items-center gap-6">
            <a href="tel:+15552400188" className="flex items-center gap-1.5 hover:text-blue-200 transition">
              <span>📞</span> +1 (555) 240-0188
            </a>
            <a href="mailto:info@gmail.com" className="flex items-center gap-1.5 hover:text-blue-200 transition">
              <span>✉</span> info@gmail.com
            </a>
          </div>
          
      
          <div className="flex items-center gap-4 text-sm">
            <a href="#" className="hover:scale-110 transition"><i className="fab fa-facebook"></i></a>
            <a href="#" className="hover:scale-110 transition"><i className="fab fa-instagram"></i></a>
            <a href="#" className="hover:scale-110 transition"><i className="fab fa-linkedin"></i></a>
          </div>
        </div>
      </div>

  
      <nav className="w-full bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          
      
          <div className="flex items-center gap-2 cursor-pointer">
        
            <span className="text-xl font-black text-[#0D1B2A] tracking-wider uppercase">
              Pro<span className="text-[#4CAF50]">Longevity</span>
              <div className="text-[9px] text-[#0060B6] tracking-[0.3em] font-bold mt-[-4px]">
                — Peptides —
              </div>
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-10 text-sm font-bold text-slate-800">
            <a href="#" className="text-black border-b-2 border-black pb-1">Home</a>
            <a href="#" className="text-slate-600 hover:text-black transition flex items-center gap-1">
              Peptides <span>Selection</span>
            </a>
            <a href="#" className="text-slate-600 hover:text-black transition">Contact Us</a>
          </div>

          
          <div className="flex items-center gap-3">
        
            <button className="w-10 h-10 bg-[#0060B6] hover:bg-blue-700 text-white rounded-full flex items-center justify-center transition shadow-md cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l3 3m0 0-3 3m3-3H8.25" />
              </svg>
            </button>

        
            <button className="w-10 h-10 bg-[#0060B6] hover:bg-blue-700 text-white rounded-full flex items-center justify-center transition shadow-md cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
              </svg>
            </button>
          </div>

        </div>
      </nav>
    </header>
  );
}