'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, Play } from 'lucide-react';

const SLIDES = [
  {
    image: 'https://autolandrini.com/imagens/banner/banner_motos.jpg',
    title: 'LEILÃO DE\nMOTOCICLETAS\nCOM GRANDES\nOPORTUNIDADES',
    badge: 'IPVA 2026 PAGO',
    date: 'Sexta-feira às 09h30',
    btnColor: '#FEDC00',
    textColor: '#14532d'
  },
  {
    image: 'https://autolandrini.com/imagens/banner/banner_veiculos.jpg',
    title: 'VEÍCULOS\nRECUPERADOS\nCOM DESCONTOS\nIMBATÍVEIS',
    badge: 'LANCES ON-LINE',
    date: 'Quinta-feira às 14h00',
    btnColor: '#FEDC00',
    textColor: '#14532d'
  }
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="container-v12 py-8 md:py-16 relative">
      <div className="relative w-full aspect-[21/9] rounded-[4rem] md:rounded-[6rem] overflow-hidden shadow-2xl group bg-black">
        
        {SLIDES.map((slide, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 transition-all duration-[2s] ease-in-out ${
              idx === current ? 'opacity-100 scale-100' : 'opacity-0 scale-110 pointer-events-none'
            }`}
          >
            <img 
              src={slide.image} 
              alt="Banner" 
              className={`w-full h-full object-cover transition-transform duration-[10s] ease-linear ${idx === current ? 'scale-105' : 'scale-100'}`}
            />
            
            {/* Gradient Overlay Identical */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent flex flex-col justify-center px-10 md:px-24">
              <div className={`max-w-2xl space-y-6 md:space-y-10 transition-all duration-1000 ${idx === current ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
                
                <h2 className="text-4xl md:text-7xl lg:text-[100px] font-black text-white uppercase leading-[0.8] tracking-tighter whitespace-pre-line drop-shadow-2xl">
                  {slide.title}
                </h2>

                <div className="flex flex-col md:flex-row md:items-center gap-6">
                   <div className="bg-[#FEDC00] text-[#14532d] text-[12px] md:text-[14px] font-black px-6 md:px-10 py-3 rounded-full uppercase tracking-widest inline-block shadow-lg">
                     {slide.badge}
                   </div>
                   <p className="text-white text-lg md:text-3xl font-bold drop-shadow-md">
                     {slide.date}
                   </p>
                </div>

                <div className="pt-6">
                   <button 
                     className="bg-[#FEDC00] hover:bg-[#e6c600] text-[#14532d] px-12 md:px-20 py-6 md:py-8 rounded-full font-black uppercase tracking-[0.2em] text-[14px] md:text-[18px] transition-all shadow-2xl shadow-yellow-500/20 active:scale-95"
                   >
                     Quero Participar
                   </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Indicators Identical */}
        <div className="absolute bottom-10 md:bottom-20 left-1/2 -translate-x-1/2 flex gap-4 z-10">
           {SLIDES.map((_, i) => (
             <button 
               key={i} 
               onClick={() => setCurrent(i)}
               className={`h-4 rounded-full transition-all duration-500 ${i === current ? 'w-16 bg-white' : 'w-4 bg-white/40 hover:bg-white/60'}`}
             />
           ))}
        </div>
      </div>

      {/* Spectacular Floating WhatsApp */}
      <button className="fixed bottom-10 right-10 w-24 h-24 bg-[#00a859] text-white rounded-full flex items-center justify-center shadow-[0_25px_60px_-15px_rgba(0,168,89,0.5)] z-[200] hover:scale-110 active:scale-90 transition-all group animate-bounce-subtle">
         <div className="absolute inset-0 bg-white/20 rounded-full animate-ping opacity-20"></div>
         <MessageCircle size={44} fill="white" className="relative z-10" />
      </button>

      <style jsx global>{`
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-subtle {
          animation: bounce-subtle 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
