'use client';

import { useState } from 'react';
import { Car, Bike, Truck, Anchor, Home, Tractor, Search, SlidersHorizontal } from 'lucide-react';

const CATEGORIES = [
  { id: 'veiculos', label: 'Veículos', icon: <Car size={32} />, count: 78 },
  { id: 'motocicletas', label: 'Motocicletas', icon: <Bike size={32} />, count: 32 },
  { id: 'caminhoes', label: 'Caminhões', icon: <Truck size={32} />, count: 36 },
  { id: 'embarcacoes', label: 'Embarcações', icon: <Anchor size={32} />, count: 20 },
  { id: 'imoveis', label: 'Imóveis', icon: <Home size={32} />, count: 22 },
  { id: 'agricolas', label: 'Agrícolas', icon: <Tractor size={32} />, count: 16 },
];

export default function CategoryGrid() {
  const [activeTab, setActiveTab] = useState('Pesquisa');

  return (
    <section className="container-v12 py-10 md:py-20">
      <div className="bg-white rounded-[4rem] md:rounded-[6rem] p-8 md:p-24 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.08)] border border-slate-50">
        
        {/* Tabs Identical */}
        <div className="flex gap-4 mb-10">
          {['Pesquisa', 'Fabricantes'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-12 md:px-16 py-4 rounded-2xl text-[13px] font-black uppercase tracking-[0.1em] transition-all ${
                activeTab === tab 
                ? 'bg-[#E8F5E9] text-[#00a859] shadow-inner' 
                : 'bg-[#F5F5F5] text-slate-400 hover:text-slate-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search Input Spectacular */}
        <div className="flex flex-col md:flex-row gap-6 mb-16">
          <div className="flex-1 relative group">
            <Search className="absolute left-10 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#00a859] transition-all" size={28} />
            <input 
              type="text" 
              placeholder="Digite o modelo, marca, leilão ou lote"
              className="w-full pl-24 pr-10 py-8 md:py-10 bg-white border border-gray-100 rounded-[2.5rem] text-xl font-bold outline-none focus:border-[#00a859] focus:shadow-2xl focus:shadow-emerald-500/10 transition-all placeholder:text-slate-200"
            />
          </div>
          <button className="bg-[#00a859] hover:bg-[#008f4c] text-white px-20 py-8 md:py-10 rounded-[2.5rem] font-black uppercase tracking-[0.2em] text-[15px] transition-all shadow-[0_20px_40px_-10px_rgba(0,168,89,0.4)] active:scale-95 flex items-center justify-center gap-4">
            <SlidersHorizontal size={24} />
            PESQUISAR
          </button>
        </div>

        {/* Grid Identical */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {CATEGORIES.map((cat) => (
            <button 
              key={cat.id}
              className="group relative flex items-center justify-between p-8 bg-white border border-gray-100 rounded-[2.5rem] hover:border-[#00a859] hover:shadow-2xl transition-all duration-500"
            >
              <div className="flex items-center gap-6">
                <div className="text-slate-300 group-hover:text-[#00a859] transition-colors group-hover:scale-110 duration-500">
                  {cat.icon}
                </div>
                <span className="text-[14px] font-black uppercase tracking-widest text-[#333333]">
                  {cat.label}
                </span>
              </div>
              <div className="bg-[#F5F5F5] group-hover:bg-[#E8F5E9] text-[#00a859] text-[11px] font-black px-4 py-2 rounded-xl transition-colors">
                {cat.count}
              </div>
              
              {/* Subtle Glow */}
              <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 rounded-[2.5rem] transition-opacity pointer-events-none"></div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
