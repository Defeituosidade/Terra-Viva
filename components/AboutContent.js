function AboutContent() {
  try {
    return (
      <div data-name="about-content" data-file="components/AboutContent.js">
        <section className="pt-32 pb-20 bg-gradient-to-b from-[var(--bg-light)] to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-5xl font-bold text-[var(--primary-color)] mb-6">Sobre a Terra Viva</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Somos uma empresa angolana dedicada a revolucionar a agricultura através de soluções sustentáveis e inovadoras.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <img src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=800&q=80" alt="Agricultura sustentável" className="rounded-2xl shadow-lg" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-[var(--primary-color)] mb-6">A Nossa História</h2>
                <p className="text-gray-600 text-lg mb-4 leading-relaxed">
                  A Terra Viva é uma empresa angolana dedicada ao desenvolvimento de soluções biológicas que regeneram solos, fortalecem culturas agrícolas e promovem uma agricultura verdadeiramente sustentável. Nasceu da visão conjunta de uma equipa apaixonada pela agroecologia, pela inovação e pelo poder transformador da economia circular.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed">
                 Cooperamos com agricultores, comunidades rurais e parceiros locais para promover práticas agrícolas regenerativas e soluções acessíveis. Cada produto Terra Viva reflete o compromisso colectivo da nossa equipa com um futuro agrícola mais fértil, sustentável e humano para Angola.
                </p>
              </div>

            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-md">
                <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 bg-[var(--bg-light)]">
                  <div className="icon-compass text-3xl text-[var(--secondary-color)]"></div>
                </div>
                <h3 className="text-2xl font-bold text-[var(--primary-color)] mb-4">Missão</h3>
                <p className="text-gray-600 leading-relaxed">
                  Promover a agricultura regenerativa através de soluções biológicas que devolvem vida ao solo e aumentam a produtividade.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-md">
                <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 bg-[var(--bg-light)]">
                  <div className="icon-eye text-3xl text-[var(--secondary-color)]"></div>
                </div>
                <h3 className="text-2xl font-bold text-[var(--primary-color)] mb-4">Visão</h3>
                <p className="text-gray-600 leading-relaxed">
                  Tornar-se referência nacional em bioinsumos agrícolas e inovação ambiental, expandindo o impacto por todo Angola.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-md">
                <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 bg-[var(--bg-light)]">
                  <div className="icon-heart text-3xl text-[var(--secondary-color)]"></div>
                </div>
                <h3 className="text-2xl font-bold text-[var(--primary-color)] mb-4">Valores</h3>
                <ul className="text-gray-600 space-y-2">
                  <li>• Sustentabilidade</li>
                  <li>• Inovação</li>
                  <li>• Impacto Social</li>
                  <li>• Transparência</li>
                  <li>• Desenvolvimento Local</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  } catch (error) {
    console.error('AboutContent component error:', error);
    return null;
  }
}