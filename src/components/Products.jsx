import React from 'react';

// Poore 22 Products ka exact data
const productData = [
  { id: 1, name: "GHK-Cu", price: "$69 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/ghk-1.png" },
  { id: 2, name: "SS-31", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/ss-1.png" },
  { id: 3, name: "TB-500", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/tb-1.png" },
  { id: 4, name: "Kisspeptin", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/kis-1.png" },
  { id: 5, name: "Retatrutide", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/ret-1.png" },
  { id: 6, name: "Semaglutide", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/sem-1.png" },
  { id: 7, name: "PT141", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/pt-1.png" },
  { id: 8, name: "KPV", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/kp-1.png" },
  { id: 9, name: "NAD+", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/nad-1.png" },
  { id: 10, name: "Tesamorelin", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/tes-1.png" },
  { id: 11, name: "SLU-PP-332", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/slu-1.png" },
  { id: 12, name: "Ipamorelin", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/ipa-1.png" },
  { id: 13, name: "Tirzepatide", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/tir-1.png" },
  { id: 14, name: "5-AMINO-1MQ", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/ami-1.png" },
  { id: 15, name: "Melanotan", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/mel-1.png" },
  { id: 16, name: "CJC-1295", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/cic-1.png" },
  { id: 17, name: "Epithalon", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/epi-1.png" },
  { id: 18, name: "AOD-9604", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/aod-1.png" },
  { id: 19, name: "Thymulin", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/thy-1.png" },
  { id: 20, name: "MOTS-c", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/mot-1.png" },
  { id: 21, name: "Bacwater", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/bac-1.png" },
  { id: 22, name: "BPC-157", price: "$99 USD", desc: "100% Secure Checkout", img: "https://peptide-therapy.netlify.app/assets/bpc-1.jpg" }
];

export default function Products() {
  return (
    <section className="w-full py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0D1B2A] tracking-tight">Our Products</h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">Explore premium peptide vendors</p>
        </div>

        
         
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {productData.map((product) => (
            <div 
              key={product.id} 
              className="bg-white border border-gray-200 rounded-xl p-2.5 sm:p-4 flex flex-col justify-between transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:shadow-xl hover:border-blue-300 group"
            >
              <div>
                
                <div className="w-full aspect-square bg-[#f8fafc] rounded-lg overflow-hidden border border-gray-50 flex items-center justify-center mb-3">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                
                <div className="flex items-center justify-between w-full min-h-[24px] gap-1 px-0.5">
                  <h3 className="font-bold text-xs sm:text-base text-slate-900 truncate">
                    {product.name}
                  </h3>
                  <span className="text-[11px] sm:text-sm font-black text-[#0060B6] whitespace-nowrap">
                    {product.price}
                  </span>
                </div>
              </div>

              
              <div className="mt-3 space-y-2">
                <button className="w-full bg-[#0060B6] hover:bg-blue-700 text-white text-[10px] sm:text-xs font-bold py-2 sm:py-3 px-2 rounded-lg transition-colors duration-200 flex items-center justify-center gap-1.5 cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                  </svg>
                  Add To Cart
                </button>

                
                <div className="flex items-center justify-center gap-1 text-[9px] sm:text-[11px] text-gray-400 font-medium">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-2.5 h-2.5 text-gray-400">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                  </svg>
                  {product.desc}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}