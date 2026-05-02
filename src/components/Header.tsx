'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, User, Search, ShoppingCart, Bell, LogIn, ChevronDown } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-[200] transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/80 backdrop-blur-sm py-6 border-b border-gray-100'
    }`}>
      <div className="container-v12 flex justify-between items-center px-6 lg:px-12">
        {/* Logo Identical */}
        <Link href="/" className="flex flex-col group">
          <div className="flex items-center gap-2">
            <span className="text-[28px] md:text-[34px] font-black text-[#14532d] uppercase tracking-tighter leading-none">
              Auto Landrini
            </span>
          </div>
          <div className="flex items-center gap-1 -mt-1">
            <div className="h-[2px] w-full bg-[#00a859] rounded-full"></div>
            <span className="text-[10px] font-black tracking-[0.4em] text-[#14532d] uppercase">Leilões</span>
          </div>
        </Link>

        {/* Navigation Desktop */}
        <nav className="hidden lg:flex items-center gap-12">
          {[
            { label: 'Início', href: '/' },
            { label: 'Sobre Nós', href: '/sobre-nos' },
            { label: 'Fale Conosco', href: '/contato' }
          ].map((item) => (
            <Link 
              key={item.href} 
              href={item.href}
              className={`text-[13px] font-bold uppercase tracking-[0.1em] transition-all relative ${
                pathname === item.href ? 'text-[#00a859]' : 'text-slate-600 hover:text-[#00a859]'
              }`}
            >
              {item.label}
              {pathname === item.href && (
                <div className="absolute -bottom-1 left-0 w-full h-[2.5px] bg-[#00a859] rounded-full"></div>
              )}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-6 md:gap-10">
          <Link 
            href="/cadastro" 
            className="hidden md:flex bg-[#00a859] text-white px-10 py-3.5 rounded-xl font-black uppercase tracking-[0.1em] text-[11px] hover:bg-[#008f4c] transition-all shadow-lg shadow-green-500/20"
          >
            Cadastre-se
          </Link>
          
          <Link 
            href="/login" 
            className="flex items-center gap-2 text-[12px] font-black uppercase tracking-[0.1em] text-[#00a859] hover:opacity-70 transition-all"
          >
            <LogIn size={18} strokeWidth={2.5} />
            <span className="hidden md:inline">Login</span>
          </Link>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#14532d] hover:bg-gray-100 rounded-xl transition-all"
          >
            {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu spectacular */}
      <div className={`fixed inset-0 bg-white z-[190] pt-32 px-10 flex flex-col gap-10 transition-all duration-500 lg:hidden ${
        mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
      }`}>
         <div className="flex flex-col gap-6">
            {['Início', 'Sobre Nós', 'Fale Conosco'].map((item) => (
              <Link 
                key={item} 
                href="/" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-[42px] font-black text-[#14532d] uppercase tracking-tighter border-b border-gray-50 pb-4"
              >
                {item}
              </Link>
            ))}
         </div>
         
         <div className="flex flex-col gap-4 mt-auto pb-20">
            <Link href="/cadastro" className="w-full bg-[#00a859] text-white py-6 rounded-2xl font-black uppercase text-center tracking-widest text-[14px]">Cadastre-se Agora</Link>
            <Link href="/login" className="w-full border-2 border-[#14532d] text-[#14532d] py-6 rounded-2xl font-black uppercase text-center tracking-widest text-[14px]">Entrar na Conta</Link>
         </div>
      </div>
    </header>
  );
}
