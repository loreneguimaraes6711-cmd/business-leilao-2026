'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Mail, Phone, ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react';

export default function CadastroPage() {
  const [step, setStep] = useState(1);

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      {/* Header Simples (Screenshot style) */}
      <header className="bg-[#00a859] py-8 text-white">
        <div className="container-landrini flex justify-between items-center">
           <Link href="/" className="text-2xl font-black tracking-tighter uppercase">Auto Landrini</Link>
           <div className="flex gap-8 text-[11px] font-black uppercase tracking-widest">
              <Link href="/login" className="opacity-80 hover:opacity-100">Login</Link>
              <Link href="/cadastro" className="underline underline-offset-4">Cadastre-se</Link>
           </div>
        </div>
      </header>

      <div className="container-landrini py-32 flex flex-col items-center">
        
        {step === 1 && (
          <div className="w-full max-w-xl space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
             <h1 className="text-[42px] font-black text-[#14532d] text-center uppercase tracking-tighter">Criação de Cadastro</h1>
             <div className="space-y-6">
                <input 
                  type="text" 
                  placeholder="CPF ou CNPJ"
                  className="w-full px-10 py-6 bg-white border border-gray-100 rounded-3xl text-center text-[18px] font-bold outline-none shadow-sm focus:border-[#00a859] transition-all"
                />
                <button 
                  onClick={() => setStep(2)}
                  className="w-full bg-[#14532d] hover:bg-[#0c311a] text-white py-6 rounded-3xl font-black uppercase tracking-[0.3em] text-[16px] shadow-2xl transition-all"
                >
                   Acessar
                </button>
             </div>
             
             <div className="flex justify-center pt-10">
                <div className="flex items-center gap-4 bg-white border border-gray-100 px-8 py-4 rounded-2xl shadow-sm">
                   <div className="text-slate-400">
                      <p className="text-[14px] font-black leading-tight">SSL</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest">Secure</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest">Connection</p>
                   </div>
                   <div className="w-12 h-12 bg-[#FEDC00] rounded-xl flex items-center justify-center">
                      <ShieldCheck size={32} className="text-[#14532d]" />
                   </div>
                </div>
             </div>
          </div>
        )}

        {step === 2 && (
          <div className="w-full max-w-2xl space-y-12 animate-in fade-in slide-in-from-right-4 duration-700">
             <div className="text-center space-y-2">
                <h1 className="text-[42px] font-black text-[#14532d] uppercase tracking-tighter">Dados Pessoais</h1>
                <p className="text-[12px] font-black uppercase tracking-[0.3em] text-slate-400">Etapa 2 de 4</p>
             </div>

             <div className="grid grid-cols-1 gap-6">
                <div className="relative group">
                   <p className="absolute -top-3 left-6 px-2 bg-[#F8FAFC] text-[9px] font-black text-[#00a859] uppercase tracking-widest">CPF</p>
                   <input disabled value="350.252.868-32" className="w-full px-8 py-5 bg-white/50 border border-[#00a859]/30 rounded-2xl text-[15px] font-bold text-slate-400" />
                </div>
                <div className="relative">
                   <p className="absolute -top-3 left-6 px-2 bg-[#F8FAFC] text-[9px] font-black text-[#00a859] uppercase tracking-widest">Nome Completo</p>
                   <input placeholder="Digite seu nome" className="w-full px-8 py-5 bg-white border border-[#00a859]/30 rounded-2xl text-[15px] font-bold outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="relative">
                     <p className="absolute -top-3 left-6 px-2 bg-[#F8FAFC] text-[9px] font-black text-[#00a859] uppercase tracking-widest">RG</p>
                     <input placeholder="00.000.000-0" className="w-full px-8 py-5 bg-white border border-[#00a859]/30 rounded-2xl text-[15px] font-bold outline-none" />
                  </div>
                  <div className="relative">
                     <p className="absolute -top-3 left-6 px-2 bg-[#F8FAFC] text-[9px] font-black text-[#00a859] uppercase tracking-widest">Sexo</p>
                     <select className="w-full px-8 py-5 bg-white border border-[#00a859]/30 rounded-2xl text-[15px] font-bold outline-none appearance-none">
                        <option>Selecione</option>
                        <option>Masculino</option>
                        <option>Feminino</option>
                     </select>
                  </div>
                </div>

                <div className="space-y-4">
                   <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-6">Data de Nascimento</p>
                   <div className="grid grid-cols-3 gap-4">
                      <select className="px-6 py-4 bg-white border border-[#00a859]/30 rounded-xl text-[13px] font-bold outline-none">
                         <option>Dia</option>
                         {Array.from({length: 31}, (_, i) => <option key={i+1}>{i+1}</option>)}
                      </select>
                      <select className="px-6 py-4 bg-white border border-[#00a859]/30 rounded-xl text-[13px] font-bold outline-none">
                         <option>Mês</option>
                         {['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'].map(m => <option key={m}>{m}</option>)}
                      </select>
                      <select className="px-6 py-4 bg-white border border-[#00a859]/30 rounded-xl text-[13px] font-bold outline-none">
                         <option>Ano</option>
                         {Array.from({length: 80}, (_, i) => <option key={i}>{2024 - i}</option>)}
                      </select>
                   </div>
                </div>

                <button 
                  onClick={() => setStep(3)}
                  className="w-full bg-[#14532d] hover:bg-[#0c311a] text-white py-6 rounded-3xl font-black uppercase tracking-[0.3em] text-[16px] shadow-2xl transition-all mt-6"
                >
                   Enviar
                </button>
             </div>
          </div>
        )}

        {step === 3 && (
           <div className="w-full max-w-2xl space-y-12 animate-in fade-in duration-700">
              <div className="text-center space-y-2">
                 <h1 className="text-[42px] font-black text-[#14532d] uppercase tracking-tighter">Informações de Contato</h1>
                 <p className="text-[12px] font-black uppercase tracking-[0.3em] text-slate-400">Etapa 3 de 4</p>
              </div>

              <div className="grid grid-cols-1 gap-8">
                 <div className="relative">
                    <p className="absolute -top-3 left-6 px-2 bg-[#F8FAFC] text-[9px] font-black text-[#00a859] uppercase tracking-widest">E-mail</p>
                    <input placeholder="exemplo@email.com" className="w-full px-8 py-5 bg-white border border-[#00a859]/30 rounded-2xl text-[15px] font-bold outline-none" />
                 </div>
                 <div className="grid grid-cols-2 gap-6">
                    <div className="relative">
                       <p className="absolute -top-3 left-6 px-2 bg-[#F8FAFC] text-[9px] font-black text-[#00a859] uppercase tracking-widest">Telefone Fixo</p>
                       <input placeholder="(00) 0000-0000" className="w-full px-8 py-5 bg-white border border-[#00a859]/30 rounded-2xl text-[15px] font-bold outline-none" />
                    </div>
                    <div className="relative">
                       <p className="absolute -top-3 left-6 px-2 bg-[#F8FAFC] text-[9px] font-black text-[#00a859] uppercase tracking-widest">Celular</p>
                       <input placeholder="(00) 00000-0000" className="w-full px-8 py-5 bg-white border border-[#00a859]/30 rounded-2xl text-[15px] font-bold outline-none" />
                    </div>
                 </div>

                 <div className="text-center">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-10">
                       Ao enviar, você permite que o Landrini entre em contato com você.
                    </p>
                    <button 
                      onClick={() => setStep(4)}
                      className="w-full bg-[#14532d] hover:bg-[#0c311a] text-white py-6 rounded-3xl font-black uppercase tracking-[0.3em] text-[16px] shadow-2xl transition-all"
                    >
                       Enviar
                    </button>
                 </div>
              </div>
           </div>
        )}

        {step === 4 && (
           <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[100] p-4">
              <div className="bg-white w-full max-w-md rounded-[3rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-500">
                 <div className="p-12 space-y-10">
                    <h3 className="text-2xl font-black text-[#14532d] text-center leading-tight uppercase tracking-tight">
                       Confirme se as informações estão corretas
                    </h3>

                    <div className="space-y-8">
                       <div className="flex items-center gap-6">
                          <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-slate-400">
                             <Mail size={24} />
                          </div>
                          <div>
                             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">E-mail</p>
                             <p className="text-[15px] font-bold text-[#333333]">joao@gmail.com</p>
                          </div>
                       </div>
                       <div className="flex items-center gap-6">
                          <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-slate-400">
                             <Phone size={24} />
                          </div>
                          <div>
                             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Celular</p>
                             <p className="text-[15px] font-bold text-[#333333]">(11) 9 6463-1185</p>
                          </div>
                       </div>
                    </div>
                 </div>

                 <div className="flex border-t border-gray-100 h-20">
                    <button onClick={() => setStep(3)} className="flex-1 bg-gray-50 hover:bg-gray-100 text-[#14532d] text-[12px] font-black uppercase tracking-[0.2em] transition-all">
                       Alterar
                    </button>
                    <button onClick={() => alert('Cadastro Finalizado!')} className="flex-1 bg-[#E8F5E9] hover:bg-[#d4edda] text-[#00a859] text-[12px] font-black uppercase tracking-[0.2em] transition-all border-l border-gray-100">
                       Confirmar
                    </button>
                 </div>
              </div>
           </div>
        )}
      </div>
    </main>
  );
}
