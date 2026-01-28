
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="pt-8 pb-6 px-4 text-center bg-[#0f172a] flex flex-col items-center">
      {/* Nome da Instituição - Máximo destaque conforme solicitado */}
      <div className="w-full max-w-lg sm:max-w-2xl mb-4 flex flex-col items-center">
        <h1 className="text-white font-black uppercase text-center leading-[0.9]">
          <span className="text-[2.2rem] sm:text-7xl block drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] tracking-[-0.02em]">
            Polícia Militar
          </span>
          <span className="text-[1.3rem] sm:text-3xl block opacity-100 mt-2 tracking-[0.15em] font-bold text-slate-200">
            do Estado de São Paulo
          </span>
        </h1>
        <div className="w-full h-[4px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent mt-6 shadow-[0_0_15px_rgba(234,179,8,0.4)]"></div>
      </div>

      {/* Título Principal */}
      <h2 className="text-yellow-500 text-2xl sm:text-4xl font-[900] uppercase tracking-tighter mb-1 drop-shadow-lg opacity-90">
        Consulta de Infrações
      </h2>

      {/* Subtítulo */}
      <h3 className="text-slate-500 text-sm sm:text-xl font-bold uppercase tracking-[0.25em] opacity-80">
        Motocicletas e Similares
      </h3>

      {/* Detalhe Visual de Divisão */}
      <div className="mt-8 flex justify-center items-center gap-3">
        <div className="w-16 h-[1px] bg-slate-800 rounded-full"></div>
        <div className="w-2 h-2 rotate-45 border border-yellow-500/50 bg-yellow-500/10"></div>
        <div className="w-16 h-[1px] bg-slate-800 rounded-full"></div>
      </div>
    </header>
  );
};

export default Header;
