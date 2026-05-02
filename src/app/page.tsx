'use client';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import CategoryGrid from '@/components/CategoryGrid';
import LotCard from '@/components/LotCard';
import Footer from '@/components/Footer';
import { MousePointer2 } from 'lucide-react';
import { useState } from 'react';

const MOCK_AUCTIONS = [
  {
    id: '1',
    title: 'SCANIA R 440 A 6X2 2P (DIESEL)',
    lot_number: 117,
    lot_count: 36,
    category_label: 'Recuperados de Financiamento',
    type: 'leilao' as const,
    initial_price: 150000,
    current_price: 215000,
    main_image: 'https://autolandrini.com/imagens/lotes/lote_03.jpg'
  },
  {
    id: '2',
    title: 'BARCO DE ALUMÍNIO 6M COM MOTOR 40HP',
    lot_number: 149,
    lot_count: 8,
    category_label: 'Leilão de Embarcações',
    type: 'leilao' as const,
    initial_price: 25000,
    current_price: 32000,
    main_image: 'https://autolandrini.com/imagens/lotes/lote_04.jpg'
  },
  {
    id: '3',
    title: 'JET SKI SEA DOO GTI 130 2021',
    lot_number: 128,
    lot_count: 12,
    category_label: 'Leilão de Embarcações',
    type: 'leilao' as const,
    initial_price: 45000,
    current_price: 58000,
    main_image: 'https://autolandrini.com/imagens/lotes/lote_05.jpg'
  }
];

const MOCK_DIRECT = [
  {
    id: '4',
    title: 'TOYOTA HILUX SW4 2023/2023',
    lot_number: 60886,
    type: 'venda-direta' as const,
    initial_price: 245000,
    current_price: 245000,
    main_image: 'https://autolandrini.com/imagens/lotes/lote_01.jpg'
  },
  {
    id: '5',
    title: 'MITSUBISHI L200 TRITON 2022/2022',
    lot_number: 60987,
    type: 'venda-direta' as const,
    initial_price: 185000,
    current_price: 185000,
    main_image: 'https://autolandrini.com/imagens/lotes/lote_06.jpg'
  }
];

export default function Home() {
  const [activeTab, setActiveTab] = useState('Venda Direta');

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      <Header />
      <Hero />
      <CategoryGrid />

      {/* Main Content Sections */}
      <div className="container-landrini space-y-32 py-20">
        
        {/* Section 1: Leilões em Destaque */}
        <section className="space-y-12">
          <div className="flex flex-col gap-6">
            <div className="flex gap-4">
              {['Venda Direta', 'Em Condicional', 'Arrematados'].map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-[13px] font-black uppercase tracking-widest pb-2 border-b-2 transition-all ${
                    activeTab === tab ? 'border-[#00a859] text-[#333333]' : 'border-transparent text-slate-400'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="space-y-1">
              <h2 className="text-[42px] font-black text-[#14532d] uppercase tracking-tighter leading-none">Leilões</h2>
              <p className="text-[28px] font-bold text-[#333333] tracking-tight opacity-80">em destaque</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {MOCK_AUCTIONS.map(lot => (
              <LotCard key={lot.id} lot={lot} />
            ))}
          </div>
        </section>

        {/* Section 2: Como Funciona */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
           <div className="space-y-10">
              <div className="space-y-2">
                 <h2 className="text-[42px] font-black text-[#14532d] uppercase tracking-tighter leading-none">Leilão Online</h2>
                 <p className="text-[28px] font-bold text-[#333333] tracking-tight opacity-80">Como funciona?</p>
              </div>
              <div className="space-y-6 text-[#666666] leading-relaxed">
                 <p className="text-[15px] font-bold">
                    <span className="text-[#333333]">Você já pensou em participar de um leilão online?</span> Essa modalidade tem crescido muito, oferecendo praticidade, preços competitivos e uma grande variedade de produtos.
                 </p>
                 <p className="text-[15px]">Para aproveitar as oportunidades com segurança, entenda como tudo funciona:</p>
              </div>
              <button className="flex items-center gap-4 bg-[#00a859] hover:bg-[#008f4c] text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-[12px] transition-all shadow-xl shadow-green-500/20">
                 <MousePointer2 size={20} />
                 Entenda como funciona
              </button>
           </div>
           <div className="rounded-[3.5rem] overflow-hidden shadow-2xl border-8 border-white h-[400px]">
              <img 
                src="https://maps.googleapis.com/maps/api/staticmap?center=Botucatu,SP&zoom=15&size=800x400&key=YOUR_API_KEY" 
                className="w-full h-full object-cover grayscale opacity-80" 
                alt="Localização"
              />
           </div>
        </section>

        {/* Section 3: Compre Antes (Venda Direta) */}
        <section className="space-y-12">
          <div className="space-y-1">
             <h2 className="text-[42px] font-black text-[#14532d] uppercase tracking-tighter leading-none">Compre antes</h2>
             <p className="text-[28px] font-bold text-[#333333] tracking-tight opacity-80">do Leilão</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {MOCK_DIRECT.map(lot => (
              <LotCard key={lot.id} lot={lot} />
            ))}
          </div>
        </section>

      </div>

      <Footer />
    </main>
  );
}
