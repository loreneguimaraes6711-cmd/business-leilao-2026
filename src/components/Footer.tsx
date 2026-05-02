'use client';

import Link from 'next/link';
import { Phone, Mail, MapPin, ShieldCheck, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#00a859] text-white pt-24 pb-12 mt-32 relative overflow-hidden">
      
      {/* Registration Call to Action Identical */}
      <div className="absolute top-[-45px] left-1/2 -translate-x-1/2 w-full max-w-[1440px] px-6">
         <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-3 rounded-full shadow-2xl">
            <Link href="/cadastro" className="block w-full bg-[#00a859] hover:bg-[#008f4c] text-white py-8 rounded-full font-black uppercase tracking-[0.4em] text-[13px] md:text-[16px] text-center transition-all shadow-2xl border border-white/10">
               Cadastre-se agora e participe do Leilão!
            </Link>
         </div>
      </div>

      <div className="container-v12 px-8 lg:px-12 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 md:gap-24 mb-24">
          
          {/* Institutional */}
          <div className="space-y-10">
            <h4 className="text-[16px] font-black uppercase tracking-[0.2em] opacity-50">Institucional</h4>
            <ul className="space-y-5 text-[14px] font-bold">
              <li><Link href="/" className="hover:translate-x-2 transition-transform inline-block">Quem Somos</Link></li>
              <li><Link href="/" className="hover:translate-x-2 transition-transform inline-block">Termos de Responsabilidade</Link></li>
              <li><Link href="/" className="hover:translate-x-2 transition-transform inline-block">Fale Conosco</Link></li>
            </ul>
          </div>

          {/* Leilões */}
          <div className="space-y-10">
            <h4 className="text-[16px] font-black uppercase tracking-[0.2em] opacity-50">Leilões</h4>
            <ul className="space-y-5 text-[14px] font-bold">
              <li><Link href="/" className="hover:translate-x-2 transition-transform inline-block">Termos de Uso</Link></li>
              <li><Link href="/" className="hover:translate-x-2 transition-transform inline-block">Como Funciona</Link></li>
              <li><Link href="/" className="hover:translate-x-2 transition-transform inline-block">Perguntas Frequentes</Link></li>
            </ul>
          </div>

          {/* Cliente */}
          <div className="space-y-10">
            <h4 className="text-[16px] font-black uppercase tracking-[0.2em] opacity-50">Área do Cliente</h4>
            <ul className="space-y-5 text-[14px] font-bold">
              <li><Link href="/cadastro" className="hover:translate-x-2 transition-transform inline-block">Cadastre-se</Link></li>
              <li><Link href="/login" className="hover:translate-x-2 transition-transform inline-block">Login</Link></li>
            </ul>
          </div>

          {/* Atendimento Identical */}
          <div className="space-y-10">
            <h4 className="text-[16px] font-black uppercase tracking-[0.2em] opacity-50">Atendimento</h4>
            <ul className="space-y-6 text-[14px] font-bold">
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white group-hover:text-[#00a859] transition-all">
                   <Phone size={20} />
                </div>
                <span>(14) 2070-0121</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white group-hover:text-[#00a859] transition-all">
                   <div className="font-black text-[14px]">W</div>
                </div>
                <span>(14) 3116-0104</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white group-hover:text-[#00a859] transition-all">
                   <Mail size={20} />
                </div>
                <span className="text-[12px] break-all">sac@autolandrini.com</span>
              </li>
              <li className="text-[11px] opacity-60 leading-relaxed uppercase tracking-widest pt-4">
                Segunda à Sexta: 09h às 18h<br />
                Sábados: 09h às 14h
              </li>
            </ul>
          </div>

          {/* Visitação Identical */}
          <div className="space-y-10">
            <h4 className="text-[16px] font-black uppercase tracking-[0.2em] opacity-50">Visitação</h4>
            <div className="text-[12px] font-bold space-y-6 uppercase tracking-wider leading-relaxed">
              <p className="text-white/100">Um dia antes do leilão, das 09:00h às 12:00h *</p>
              <div className="flex gap-4">
                 <MapPin size={20} className="shrink-0 text-white/50" />
                 <p className="opacity-80">
                   R. 3 Lurdes Tonelli Basseto, 259<br />
                   Distrito Industrial III - Botucatu/SP<br />
                   CEP: 18608-750
                 </p>
              </div>
              <p className="text-[10px] italic opacity-60 font-medium">* Mediante agendamento prévio</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar Identical */}
        <div className="border-t border-white/10 pt-16 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="space-y-4 text-center md:text-left">
             <p className="text-[11px] font-bold uppercase tracking-[0.3em] opacity-40 leading-loose">
               © 2026 - Auto Landrini - Todos os direitos reservados.<br />
               A cópia ou reprodução não autorizada do conteúdo deste site poderá acarretar em penas previstas em lei.
             </p>
          </div>
          
          <div className="flex items-center gap-12 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
             <div className="bg-white px-6 py-3 rounded-xl">
                <span className="text-black font-black text-[14px] tracking-tighter">SECTIGO</span>
             </div>
             <div className="flex gap-1.5">
                <div className="w-12 h-8 bg-red-600 rounded-sm"></div>
                <div className="w-12 h-8 bg-white rounded-sm"></div>
                <div className="w-12 h-8 bg-black rounded-sm"></div>
             </div>
          </div>
        </div>
      </div>

      {/* Background Spectacular Pattern */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
    </footer>
  );
}
