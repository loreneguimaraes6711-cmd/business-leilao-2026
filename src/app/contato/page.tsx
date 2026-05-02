'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';

export default function ContatoPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      <Header />

      <div className="container-landrini py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
           
           {/* Left: Info */}
           <div className="space-y-16">
              <div className="space-y-4">
                 <h1 className="text-[56px] font-black text-[#14532d] uppercase tracking-tighter leading-none">Fale Conosco</h1>
                 <p className="text-[14px] font-black uppercase tracking-[0.4em] text-slate-400">Atendimento oficial Auto Landrini</p>
              </div>

              <div className="space-y-12">
                 <div className="flex items-center gap-8 group">
                    <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-[#00a859] shadow-sm border border-gray-100 group-hover:bg-[#00a859] group-hover:text-white transition-all">
                       <Phone size={32} />
                    </div>
                    <div>
                       <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">Telefone Principal</p>
                       <p className="text-[20px] font-black text-[#333333]">(14) 2070-0121</p>
                    </div>
                 </div>

                 <div className="flex items-center gap-8 group">
                    <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-[#00a859] shadow-sm border border-gray-100 group-hover:bg-[#00a859] group-hover:text-white transition-all">
                       <MessageCircle size={32} />
                    </div>
                    <div>
                       <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">WhatsApp Oficial</p>
                       <p className="text-[20px] font-black text-[#333333]">(14) 3116-0104</p>
                    </div>
                 </div>

                 <div className="flex items-center gap-8 group">
                    <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-[#00a859] shadow-sm border border-gray-100 group-hover:bg-[#00a859] group-hover:text-white transition-all">
                       <Mail size={32} />
                    </div>
                    <div>
                       <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">E-mail de Suporte</p>
                       <p className="text-[20px] font-black text-[#333333]">sac@autolandrini.com</p>
                    </div>
                 </div>
              </div>
           </div>

           {/* Right: Form */}
           <div className="card-landrini p-16 space-y-12 shadow-2xl">
              <h3 className="text-2xl font-black text-[#14532d] uppercase tracking-tight">Envie uma mensagem</h3>
              <div className="grid grid-cols-1 gap-8">
                 <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-2">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Seu Nome</p>
                       <input className="w-full px-8 py-5 bg-[#F8FAFC] border border-gray-100 rounded-2xl text-[14px] font-bold outline-none" />
                    </div>
                    <div className="space-y-2">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Seu E-mail</p>
                       <input className="w-full px-8 py-5 bg-[#F8FAFC] border border-gray-100 rounded-2xl text-[14px] font-bold outline-none" />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Assunto</p>
                    <input className="w-full px-8 py-5 bg-[#F8FAFC] border border-gray-100 rounded-2xl text-[14px] font-bold outline-none" />
                 </div>
                 <div className="space-y-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Mensagem</p>
                    <textarea rows={5} className="w-full px-8 py-5 bg-[#F8FAFC] border border-gray-100 rounded-2xl text-[14px] font-bold outline-none resize-none"></textarea>
                 </div>
                 <button className="w-full bg-[#00a859] hover:bg-[#008f4c] text-white py-6 rounded-3xl font-black uppercase tracking-[0.3em] text-[13px] transition-all shadow-xl shadow-green-500/20 flex items-center justify-center gap-4">
                    <Send size={20} /> Enviar Mensagem
                 </button>
              </div>
           </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
