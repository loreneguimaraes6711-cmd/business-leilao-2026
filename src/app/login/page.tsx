'use client';

import Link from 'next/link';
import { ShieldCheck, Lock, User } from 'lucide-react';

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      {/* Header Simples */}
      <header className="bg-[#00a859] py-8 text-white">
        <div className="container-landrini flex justify-between items-center">
           <Link href="/" className="text-2xl font-black tracking-tighter uppercase">Auto Landrini</Link>
           <div className="flex gap-8 text-[11px] font-black uppercase tracking-widest">
              <Link href="/login" className="underline underline-offset-4">Login</Link>
              <Link href="/cadastro" className="opacity-80 hover:opacity-100">Cadastre-se</Link>
           </div>
        </div>
      </header>

      <div className="container-landrini py-32 flex flex-col items-center">
        <div className="w-full max-w-xl space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
           <div className="text-center space-y-4">
              <h1 className="text-[42px] font-black text-[#14532d] uppercase tracking-tighter">Acesse sua Conta</h1>
              <p className="text-[12px] font-black uppercase tracking-[0.3em] text-slate-400">Entre para participar dos leilões</p>
           </div>

           <div className="bg-white p-12 rounded-[3.5rem] shadow-sm border border-gray-100 space-y-8">
              <div className="space-y-6">
                 <div className="relative">
                    <User className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                    <input 
                      type="text" 
                      placeholder="CPF ou E-mail"
                      className="w-full pl-16 pr-8 py-5 bg-[#F8FAFC] border border-gray-100 rounded-2xl text-[15px] font-bold outline-none focus:border-[#00a859] transition-all"
                    />
                 </div>
                 <div className="relative">
                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                    <input 
                      type="password" 
                      placeholder="Sua Senha"
                      className="w-full pl-16 pr-8 py-5 bg-[#F8FAFC] border border-gray-100 rounded-2xl text-[15px] font-bold outline-none focus:border-[#00a859] transition-all"
                    />
                 </div>
              </div>

              <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-widest px-4">
                 <label className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-[#00a859] transition-colors">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#00a859] focus:ring-[#00a859]" />
                    Lembrar-me
                 </label>
                 <Link href="/recuperar-senha" title="Recuperar Senha" className="text-[#00a859] hover:underline">Esqueci minha senha</Link>
              </div>

              <button className="w-full bg-[#14532d] hover:bg-[#0c311a] text-white py-6 rounded-3xl font-black uppercase tracking-[0.3em] text-[16px] shadow-2xl transition-all">
                 Entrar
              </button>
           </div>
           
           <div className="flex justify-center pt-10">
              <div className="flex items-center gap-4 bg-white border border-gray-100 px-8 py-4 rounded-2xl shadow-sm">
                 <div className="text-slate-400">
                    <p className="text-[14px] font-black leading-tight">SSL</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest">Secure</p>
                 </div>
                 <div className="w-12 h-12 bg-[#FEDC00] rounded-xl flex items-center justify-center">
                    <ShieldCheck size={32} className="text-[#14532d]" />
                 </div>
              </div>
           </div>
        </div>
      </div>
    </main>
  );
}
