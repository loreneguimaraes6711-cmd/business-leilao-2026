'use client';

import { Gavel, Clock, MapPin, ChevronRight, ShieldCheck, Heart } from 'lucide-react';
import Link from 'next/link';

interface LotCardProps {
  lot: {
    id: string;
    title: string;
    lot_number: number;
    lot_count?: number;
    category_label?: string;
    type: 'leilao' | 'venda-direta';
    initial_price: number;
    current_price: number;
    main_image: string;
    starts_at?: string;
    ends_at?: string;
  }
}

export default function LotCard({ lot }: LotCardProps) {
  const isAuction = lot.type === 'leilao';

  return (
    <div className="group relative bg-white rounded-[3.5rem] border border-gray-100 overflow-hidden shadow-[0_15px_40px_-15px_rgba(0,0,0,0.08)] hover:shadow-[0_50px_100px_-30px_rgba(0,0,0,0.15)] transition-all duration-700 hover:-translate-y-4">
      {/* Image Area Identical */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img 
          src={lot.main_image} 
          alt={lot.title} 
          className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
        />
        
        {/* Top Badges */}
        <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm text-[#333333] text-[11px] font-black px-5 py-2.5 rounded-2xl uppercase tracking-widest shadow-md">
          {lot.lot_count || 1} Lote{lot.lot_count && lot.lot_count > 1 ? 's' : ''}
        </div>
        
        <div className="absolute bottom-6 left-6 bg-black/40 backdrop-blur-md text-white text-[10px] font-black px-6 py-3 rounded-xl uppercase tracking-[0.2em]">
          {lot.category_label || 'Leilão de Veículos'}
        </div>

        {/* LOTE FINANCIAMENTO - GOLD CIRCLE BADGE IDENTICAL */}
        <div className="absolute bottom-6 right-6 group/badge">
           <div className="bg-white p-4 rounded-[2rem] shadow-2xl flex flex-col items-center border border-gray-100 group-hover/badge:scale-110 transition-transform">
             <div className="w-14 h-14 bg-[#FEDC00] rounded-full flex items-center justify-center text-[#14532d] mb-2 shadow-lg">
                <Gavel size={28} strokeWidth={3} />
             </div>
             <p className="text-[9px] font-black text-center uppercase tracking-tighter text-[#14532d] leading-none">
                LOTE<br/>FINANC.
             </p>
           </div>
        </div>
      </div>

      {/* Content Area Identical */}
      <div className="p-10 space-y-8">
        <div className="flex justify-between items-start gap-4">
           <h3 className="text-xl font-black text-[#14532d] uppercase leading-[1.1] tracking-tight group-hover:text-[#00a859] transition-colors line-clamp-2">
             {lot.title}
           </h3>
           <span className="text-[11px] font-bold text-slate-300 uppercase whitespace-nowrap pt-1">Cód. {lot.lot_number}</span>
        </div>

        {isAuction ? (
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-4 py-6 border-y border-gray-50">
               <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Abertura</p>
                  <p className="text-[13px] font-bold text-[#333333]">30/04/26 - 09:00</p>
               </div>
               <div className="space-y-1 text-right">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Fechamento</p>
                  <p className="text-[13px] font-bold text-[#333333]">08/05/26 - 09:30</p>
               </div>
            </div>

            <div className="flex items-center justify-center gap-3">
               <Clock size={18} className="text-[#00a859] animate-pulse" />
               <p className="text-[14px] font-black text-[#333333] uppercase tracking-widest">
                 5 dias <span className="text-slate-300 font-bold">16h e 25m</span>
               </p>
            </div>

            <Link href={`/lote/${lot.id}`} className="block w-full bg-[#00a859] hover:bg-[#008f4c] text-white py-7 rounded-[2rem] font-black uppercase tracking-[0.3em] text-[12px] text-center transition-all shadow-[0_15px_30px_-5px_rgba(0,168,89,0.3)] active:scale-95">
               Aberto para Lances
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex justify-between items-end py-6 border-y border-gray-50">
               <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Lance Mínimo</p>
                  <p className="text-[24px] font-black text-[#14532d] tracking-tighter">
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(lot.initial_price)}
                  </p>
               </div>
               <div className="text-right">
                  <div className="bg-[#E8F5E9] text-[#00a859] text-[10px] font-black px-4 py-2 rounded-xl uppercase tracking-widest">
                    Venda Direta
                  </div>
               </div>
            </div>

            <Link href={`/lote/${lot.id}`} className="block w-full bg-[#00a859] hover:bg-[#008f4c] text-white py-7 rounded-[2rem] font-black uppercase tracking-[0.3em] text-[12px] text-center transition-all shadow-[0_15px_30px_-5px_rgba(0,168,89,0.3)] active:scale-95">
               Venda Direta
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
