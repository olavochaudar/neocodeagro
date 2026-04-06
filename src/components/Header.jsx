import React, { useState } from 'react';
import {
  ShoppingCart, User, Menu, X, Leaf, ChevronRight,
  Trash2, ArrowRight, Mail, Lock, LogOut
} from 'lucide-react';

// --- Subcomponente: Login Modal ---
const LoginModal = ({ isOpen, onClose, onLoginSuccess }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose} />
      <div className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in duration-300">
        <div className="bg-[#1B5E20] p-8 text-white text-center relative">
          <button onClick={onClose} className="absolute top-4 right-4 p-1 hover:bg-white/20 rounded-full transition-colors"><X size={20} /></button>
          <h2 className="text-2xl font-bold italic tracking-tighter">NEO CODE <span className="opacity-70 text-sm block not-italic">Acesso do Produtor</span></h2>
        </div>
        <form className="p-8 space-y-4" onSubmit={(e) => { e.preventDefault(); onLoginSuccess(); }}>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase ml-1">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input type="email" placeholder="seu@email.com" className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#1B5E20] outline-none" required />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Senha</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input type="password" placeholder="••••••••" className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#1B5E20] outline-none" required />
            </div>
          </div>
          <button className="w-full bg-[#1B5E20] hover:bg-[#154718] text-white py-4 rounded-xl font-bold shadow-lg shadow-green-900/20 transition-all flex items-center justify-center gap-2">
            Entrar no Painel <ArrowRight size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

// --- Componente Principal: Header ---
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Sobre', href: '#' },
    { name: 'Categorias', href: '#' },
    { name: 'Produtos', href: '#' },
    { name: 'Contato', href: '#' },
  ];

  return (
    <>
      <header className="sticky top-0 z-[100] w-full bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">

          {/* Logo Section */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="bg-[#1B5E20] p-1.5 rounded-lg shadow-md">
              <Leaf className="text-white w-5 h-5 md:w-6 md:h-6" />
            </div>
            <h1 className="text-lg md:text-2xl font-black tracking-tighter text-slate-800 whitespace-nowrap">
              NEO CODE <span className="text-[#1B5E20]">AGRO</span>
            </h1>
          </div>

          {/* Nav Desktop */}
          <nav className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-sm font-bold text-slate-500 hover:text-[#1B5E20] transition-all uppercase tracking-wider">
                {link.name}
              </a>
            ))}
          </nav>

          {/* Actions: Cart & Login */}
          <div className="flex items-center gap-2 relative">

            {/* Botão Carrinho com Dropdown */}
            <div className="relative">
              <button
                onClick={() => { setIsCartOpen(!isCartOpen); setIsMenuOpen(false); }}
                className={`p-2.5 rounded-full transition-all ${isCartOpen ? 'bg-[#1B5E20] text-white shadow-lg' : 'text-slate-600 hover:bg-gray-100'}`}
              >
                <ShoppingCart size={22} />
                <span className="absolute top-0.5 right-0.5 bg-orange-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">2</span>
              </button>

              {/* DROPDOWN CARRINHO REFINADO */}
              {isCartOpen && (
                <div className="absolute right-0 mt-4 w-[320px] sm:w-[380px] bg-white border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.15)] rounded-3xl overflow-hidden z-[110] animate-in zoom-in duration-200 origin-top-right">
                  <div className="p-5 border-b border-gray-50 bg-gray-50/50 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800">Meu Carrinho</h3>
                    <span className="text-[10px] font-black bg-[#1B5E20] text-white px-2 py-0.5 rounded-full">2 ITENS</span>
                  </div>

                  <div className="max-h-[300px] overflow-y-auto p-4 space-y-4 custom-scrollbar">
                    {/* Item 1 */}
                    <div className="flex gap-3 p-2 hover:bg-slate-50 rounded-2xl transition-all">
                      <div className="w-14 h-14 bg-slate-100 rounded-xl overflow-hidden border border-slate-200 shrink-0">
                        <img src="https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?w=80&h=80&fit=crop" className="w-full h-full object-cover" alt="item" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h4 className="text-xs font-bold text-slate-700 leading-tight">Semente de Soja Híbrida 20kg</h4>
                          <button className="text-slate-300 hover:text-red-500"><Trash2 size={14} /></button>
                        </div>
                        <p className="text-xs font-black text-[#1B5E20] mt-1">R$ 120,00</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 bg-slate-50 border-t border-gray-100">
                    <div className="flex justify-between items-end mb-4">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total</p>
                        <p className="text-xl font-black text-slate-800">R$ 291,00</p>
                      </div>
                    </div>
                    <button className="w-full bg-[#1B5E20] hover:bg-[#154718] text-white py-3.5 rounded-xl font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all active:scale-95 group">
                      Finalizar Pedido <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Login Button */}
            {!isLoggedIn ? (
              <button
                onClick={() => setIsLoginModalOpen(true)}
                className="hidden sm:flex items-center gap-2 bg-[#1B5E20] hover:bg-[#154718] text-white px-5 py-2.5 rounded-full font-bold text-sm shadow-md transition-all active:scale-95"
              >
                <User size={18} /> <span>Entrar</span>
              </button>
            ) : (
              <button
                onClick={() => setIsLoggedIn(false)}
                className="hidden sm:flex items-center gap-2 bg-slate-100 text-slate-700 px-5 py-2.5 rounded-full font-bold text-sm hover:bg-red-50 hover:text-red-600 transition-all border border-slate-200"
              >
                <LogOut size={18} /> <span>Sair</span>
              </button>
            )}

            {/* Botão Mobile */}
            <button className="md:hidden p-2 text-slate-800" onClick={() => { setIsMenuOpen(!isMenuOpen); setIsCartOpen(false); }}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </header>

      {/* MENU MOBILE OVERLAY */}
      <div className={`fixed inset-0 top-20 bg-white z-[90] transition-all duration-300 md:hidden ${isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col p-6 gap-2">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)} className="flex justify-between items-center text-lg font-bold text-slate-700 p-4 border-b border-gray-50">
              {link.name} <ChevronRight className="text-[#1B5E20]" size={20} />
            </a>
          ))}
          <div className="mt-8 px-4">
            {!isLoggedIn ? (
              <button onClick={() => { setIsLoginModalOpen(true); setIsMenuOpen(false); }} className="w-full bg-[#1B5E20] text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-lg">
                <User size={20} /> Minha Conta
              </button>
            ) : (
              <button onClick={() => setIsLoggedIn(false)} className="w-full bg-red-50 text-red-600 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3">
                <LogOut size={20} /> Sair da Conta
              </button>
            )}
          </div>
        </div>
      </div>

      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} onLoginSuccess={() => { setIsLoggedIn(true); setIsLoginModalOpen(false); }} />
    </>
  );
};

export default Header;