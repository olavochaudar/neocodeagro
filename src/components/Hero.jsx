import React from 'react';

const Hero = () => {
  return (
    <section className="relative w-full h-[60vh] md:h-[80vh] min-h-[450px] flex items-center justify-center overflow-hidden">

      {/* 1. Imagem de Fundo Responsiva */}
      <div className="absolute inset-0 z-0">
        <img
          src="imagemHero.png"
          alt="Neo Code Agro"
          className="w-full h-full object-cover object-center"
        /* 
           object-cover: a imagem preenche o espaço sem esticar.
           h-[60vh]: no celular ocupa 60% da altura da tela.
           md:h-[80vh]: no computador ocupa 80% da altura da tela.
        */
        />
        {/* Overlay: Escurece a imagem para o texto ser lido em qualquer tela */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* 2. Conteúdo Centralizado */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">

        {/* Título: Tamanho 3xl no mobile e 6xl no desktop */}
        <h1 className="text-4xl md:text-7xl font-black text-white mb-4 tracking-tighter leading-tight transition-all">
          Neo Code <span className="text-[#4CAF50]">Agro</span>
        </h1>

        {/* Subtítulo: Texto menor no mobile e maior no desktop */}
        <p className="text-base md:text-xl text-gray-200 max-w-lg mx-auto font-medium leading-relaxed">
          Onde a tecnologia e a terra se encontram para cultivar o futuro.
        </p>

        {/* Botão Responsivo */}
        <div className="mt-8">
          <button className="w-full sm:w-auto bg-[#1B5E20] hover:bg-[#154718] text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-xl active:scale-95">
            Ver Produtos
          </button>
        </div>

      </div>

      {/* 3. Detalhe visual opcional (linha decorativa na base) */}
      <div className="absolute bottom-0 w-full h-1.5 bg-gradient-to-r from-transparent via-[#1B5E20] to-transparent opacity-50"></div>

    </section>
  );
};

export default Hero;