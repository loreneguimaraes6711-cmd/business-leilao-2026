'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ChevronLeft, ChevronRight, Gavel, Clock, MapPin, Share2, Printer, Info, User, Eye, Lock, FileText, Plus } from 'lucide-react';
import { useState } from 'react';

export default function LotePage() {
  const [selectedImage, setSelectedImage] = useState(0);

  const images = [
    'https://autolandrini.com/imagens/lotes/lote_06.jpg',
    'https://autolandrini.com/imagens/lotes/lote_06_1.jpg',
    'https://autolandrini.com/imagens/lotes/lote_06_2.jpg',
    'https://autolandrini.com/imagens/lotes/lote_06_3.jpg'
  ];

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      <Header />

      <div className="container-landrini py-12">
        {/* Navigation Bar */}
        <div className="flex justify-between items-center mb-10">
           <button className="flex items-center gap-2 text-[12px] font-black uppercase tracking-widest text-[#666666] hover:text-[#00a859] transition-all">
              <ChevronLeft size={20} /> Voltar
           </button>
           <button className="bg-[#00a859] text-white px-8 py-3 rounded-xl font-black uppercase tracking-[0.2em] text-[11px] hover:bg-[#008f4c] shadow-lg shadow-green-500/20">
              Edital
           </button>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
           
           {/* Left Column: Media & Specs */}
           <div className="lg:col-span-8 space-y-10">
              <div className="space-y-4">
                 <h1 className="text-[32px] font-black text-[#14532d] uppercase tracking-tighter leading-tight">MITSUBISHI L200 TRITON - 21/22</h1>
                 <div className="flex flex-wrap gap-3">
                    <span className="bg-slate-500 text-white text-[9px] font-black px-4 py-2 rounded-lg uppercase tracking-widest">Recuperados de Financiamento</span>
                    <div className="flex items-center gap-2 bg-gray-100 text-slate-500 text-[9px] font-black px-4 py-2 rounded-lg uppercase tracking-widest border border-gray-200">
                       <Gavel size={12} /> 10 Lances
                    </div>
                    <div className="flex items-center gap-2 bg-gray-100 text-slate-500 text-[9px] font-black px-4 py-2 rounded-lg uppercase tracking-widest border border-gray-200">
                       <Lock size={12} /> Privado
                    </div>
                    <div className="flex items-center gap-2 bg-gray-100 text-slate-500 text-[9px] font-black px-4 py-2 rounded-lg uppercase tracking-widest border border-gray-200">
                       <Eye size={12} /> 122 Visualizações
                    </div>
                    <div className="flex items-center gap-2 bg-gray-100 text-slate-500 text-[9px] font-black px-4 py-2 rounded-lg uppercase tracking-widest border border-gray-200">
                       Praça Única
                    </div>
                 </div>
              </div>

              {/* Gallery */}
              <div className="card-landrini p-4">
                 <div className="relative aspect-video rounded-[2.5rem] overflow-hidden mb-6 bg-gray-100">
                    <img src={images[selectedImage]} className="w-full h-full object-contain" alt="Mitsubishi L200" />
                    <button className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center transition-all">
                       <ChevronLeft size={24} />
                    </button>
                    <button className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center transition-all">
                       <ChevronRight size={24} />
                    </button>
                    
                    <div className="absolute bottom-10 right-10">
                       <div className="bg-white p-4 rounded-3xl shadow-2xl">
                          <img src="/icons/hammer-gold.png" className="w-16 h-16 object-contain" alt="hammer" />
                          <p className="text-[10px] font-black text-center mt-2 uppercase tracking-tighter">Lote Financ.</p>
                       </div>
                    </div>
                 </div>
                 
                 <div className="grid grid-cols-4 gap-4">
                    {images.map((img, i) => (
                      <button 
                        key={i} 
                        onClick={() => setSelectedImage(i)}
                        className={`aspect-video rounded-2xl overflow-hidden border-4 transition-all ${selectedImage === i ? 'border-[#00a859]' : 'border-transparent'}`}
                      >
                         <img src={img} className="w-full h-full object-cover" />
                      </button>
                    ))}
                 </div>
              </div>

              {/* Specs Grid */}
              <div className="card-landrini p-12 space-y-10">
                 <div className="flex justify-between items-center">
                    <h3 className="text-xl font-black text-[#14532d] uppercase tracking-tight">Descrição</h3>
                    <span className="bg-[#00a859] text-white text-[9px] font-black px-4 py-2 rounded-lg uppercase tracking-widest">Online e Presencial</span>
                 </div>
                 
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-y-10 gap-x-12">
                    {[
                      { l: 'Marca', v: 'Mitsubishi' }, { l: 'Modelo', v: 'L200' }, { l: 'Versão', v: '2.4 16V TURBO SPORT HPE-S CD 4P 4X4' },
                      { l: 'Categoria', v: 'Caminhonetes' }, { l: 'Ano do Modelo', v: '2022' }, { l: 'Ano de Fabricação', v: '2021' },
                      { l: 'Combustível', v: 'Diesel' }, { l: 'Câmbio', v: 'Automático' }, { l: 'Quilometragem', v: '89.614' },
                      { l: 'Tipo de Chassi', v: 'Normal' }, { l: 'Chave', v: 'Sim' }, { l: 'Blindagem', v: 'Não' }
                    ].map((spec, i) => (
                      <div key={i} className="space-y-1">
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{spec.l}</p>
                         <p className="text-[13px] font-bold text-[#333333] leading-tight">{spec.v}</p>
                      </div>
                    ))}
                 </div>

                 {/* Accordions */}
                 <div className="space-y-4 pt-10 border-t border-gray-100">
                    {['Histórico de Lances', 'Visitação', 'Condições de Venda', 'Importante'].map((title) => (
                      <button key={title} className="w-full flex justify-between items-center p-6 bg-[#F8FAFC] rounded-2xl border border-gray-100 group hover:border-[#00a859] transition-all">
                         <span className="text-[13px] font-black text-[#14532d] uppercase tracking-tight">{title}</span>
                         <ChevronRight size={20} className="text-slate-400 group-hover:text-[#00a859] group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                 </div>
              </div>
           </div>

           {/* Right Column: Bid System */}
           <div className="lg:col-span-4 space-y-10">
              {/* Bidding Card */}
              <div className="card-landrini overflow-visible">
                 <div className="bg-[#111] text-white py-6 text-center text-[13px] font-black uppercase tracking-[0.3em]">
                    Aberto para Lances
                 </div>
                 
                 <div className="p-10 space-y-8">
                    <div className="grid grid-cols-2 gap-8 text-center border-b border-gray-50 pb-8">
                       <div className="space-y-1">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lance Inicial</p>
                          <p className="text-[16px] font-black text-[#333333]">R$ 76.500,00</p>
                       </div>
                       <div className="space-y-1">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lote</p>
                          <p className="text-[16px] font-black text-[#333333]">171 / 8</p>
                       </div>
                       <div className="space-y-1">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Início</p>
                          <p className="text-[13px] font-bold text-[#333333]">29/04/26 - 09:00</p>
                       </div>
                       <div className="space-y-1">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Término</p>
                          <p className="text-[13px] font-bold text-[#333333]">06/05/26 - 09:21</p>
                       </div>
                    </div>

                    {/* Quick Bids */}
                    <div className="space-y-3">
                       {[87500, 88500, 89500, 90500].map((val) => (
                         <button key={val} className="w-full flex items-center justify-between p-4 bg-white border-2 border-gray-50 rounded-2xl hover:border-[#00a859] group transition-all">
                            <div className="w-8 h-8 bg-gray-50 rounded-full flex items-center justify-center text-[#00a859] group-hover:bg-[#E8F5E9]">
                               <Plus size={16} strokeWidth={4} />
                            </div>
                            <span className="text-[15px] font-black text-[#333333]">
                               {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val)}
                            </span>
                         </button>
                       ))}
                    </div>

                    <div className="space-y-4">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Para outros valores:</p>
                       <div className="flex gap-4">
                          <input type="text" placeholder="0,00" className="flex-1 px-6 py-4 bg-[#F8FAFC] border border-gray-100 rounded-2xl text-[18px] font-black outline-none" />
                          <button className="bg-black text-white px-8 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:opacity-80 transition-all">
                             Dar Lance
                          </button>
                       </div>
                    </div>

                    <button className="w-full bg-[#00a859] hover:bg-[#008f4c] text-white py-6 rounded-3xl font-black uppercase tracking-[0.3em] text-[13px] shadow-2xl transition-all">
                       Habilitar-se para leilão
                    </button>

                    <div className="flex flex-col items-center gap-3 pt-4">
                       <div className="flex items-center gap-3 text-[#00a859]">
                          <Clock size={20} />
                          <span className="text-2xl font-black tracking-tighter">3 dias</span>
                       </div>
                       <p className="text-[12px] font-bold text-[#333333] uppercase tracking-widest">
                          16 horas, 14 minutos e 53 segundos
                       </p>
                    </div>

                    <div className="bg-[#F1F5F9] -mx-10 -mb-10 p-10 text-center space-y-4">
                       <div>
                          <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">Lance Atual</p>
                          <p className="text-[32px] font-black text-[#14532d] tracking-tighter leading-none">R$ 86.500,00</p>
                       </div>
                       <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em]">02/05/2026 07:22 | Usuário: Roger Castro</p>
                    </div>
                 </div>
              </div>

              {/* Observations Sidebar */}
              <div className="card-landrini p-10 space-y-8">
                 <h4 className="text-[16px] font-black text-[#14532d] uppercase tracking-tight">Observação</h4>
                 <div className="text-[12px] text-[#666666] space-y-6 leading-relaxed font-medium">
                    <div>
                       <p className="text-[#333333] font-black uppercase text-[10px] mb-2 tracking-widest">Bem em Exposição:</p>
                       <p>R. 3 Lurdes Tonelli Basseto, 259 - Distrito Industrial III, Botucatu-SP</p>
                       <p>CEP: 18608-750</p>
                    </div>
                    <div>
                       <p className="text-[#333333] font-black uppercase text-[10px] mb-2 tracking-widest">Vendedor:</p>
                       <p>Bancos e Financeiras.</p>
                    </div>
                    <div>
                       <p className="text-[#333333] font-black uppercase text-[10px] mb-2 tracking-widest">Entrega de Documentação:</p>
                       <p>Os documentos terão o prazo de entrega de 15 a 30 dias úteis.</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Floating Contact Trigger Button (Custom) */}
        <div className="flex justify-center mt-20">
           <button className="bg-[#00a859] hover:bg-[#008f4c] text-white px-20 py-8 rounded-full font-black uppercase tracking-[0.4em] text-[14px] shadow-2xl transition-all">
              Cadastre-se agora e participe do Leilão!
           </button>
        </div>
      </div>

      <Footer />
    </main>
  );
}
