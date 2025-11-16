function ImpactContent() {
  try {
    return (
      <div data-name="impact-content" data-file="components/ImpactContent.js">
        <section className="pt-32 pb-20 bg-gradient-to-b from-[var(--bg-light)] to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-5xl font-bold text-[var(--primary-color)] mb-6">Impacto e Sustentabilidade</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Na Terra Viva, promovemos a economia circular e apoiamos agricultores locais através de práticas sustentáveis e regenerativas.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-20">
              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6 bg-[var(--bg-light)] mx-auto">
                  <div className="icon-recycle text-5xl text-[var(--secondary-color)]"></div>
                </div>
                <div className="text-5xl font-bold text-[var(--secondary-color)] mb-2">+500</div>
                <p className="text-xl text-gray-700 font-semibold">Toneladas Transformadas</p>
                <p className="text-gray-600 mt-2">Resíduos convertidos em bioinsumos agrícolas</p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6 bg-[var(--bg-light)] mx-auto">
                  <div className="icon-users text-5xl text-[var(--secondary-color)]"></div>
                </div>
                <div className="text-5xl font-bold text-[var(--secondary-color)] mb-2">+200</div>
                <p className="text-xl text-gray-700 font-semibold">Agricultores Beneficiados</p>
                <p className="text-gray-600 mt-2">Em várias províncias de Angola</p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6 bg-[var(--bg-light)] mx-auto">
                  <div className="icon-leaf text-5xl text-[var(--secondary-color)]"></div>
                </div>
                <div className="text-5xl font-bold text-[var(--secondary-color)] mb-2">100%</div>
                <p className="text-xl text-gray-700 font-semibold">Aproveitamento</p>
                <p className="text-gray-600 mt-2">De resíduos orgânicos transformados</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-12 shadow-lg mb-12">
              <h2 className="text-3xl font-bold text-[var(--primary-color)] mb-8 text-center">Economia Circular</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80" alt="Impacto ambiental" className="rounded-xl shadow-md" />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-gray-600 text-lg leading-relaxed mb-4">
                    A Terra Viva transforma resíduos orgânicos em recursos valiosos, fechando o ciclo de produção e reduzindo o impacto ambiental.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="icon-check-circle text-2xl text-[var(--secondary-color)] mr-3 mt-1"></div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">Redução de Resíduos</h4>
                        <p className="text-gray-600">Desviamos toneladas de resíduos de aterros</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="icon-check-circle text-2xl text-[var(--secondary-color)] mr-3 mt-1"></div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">Regeneração do Solo</h4>
                        <p className="text-gray-600">Devolvemos vida e nutrientes à terra</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="icon-check-circle text-2xl text-[var(--secondary-color)] mr-3 mt-1"></div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">Desenvolvimento Local</h4>
                        <p className="text-gray-600">Apoiamos comunidades agrícolas</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[var(--secondary-color)] rounded-2xl p-12 text-white text-center">
              <h2 className="text-4xl font-bold mb-4">
                "Cada produto Terra Viva representa um passo em direção a uma Angola mais verde, fértil e sustentável."
              </h2>
            </div>
          </div>
        </section>
      </div>
    );
  } catch (error) {
    console.error('ImpactContent component error:', error);
    return null;
  }
}