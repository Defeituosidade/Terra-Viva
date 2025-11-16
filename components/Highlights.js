function Highlights() {
  try {
    const highlights = [
      { icon: 'target', title: 'Missão', text: 'Promover a agricultura regenerativa através de soluções biológicas' },
      { icon: 'package', title: 'Produtos', text: 'Bioinsumos agrícolas sustentáveis e de alta eficácia' },
      { icon: 'trending-up', title: 'Impacto', text: 'Transformando resíduos em produtividade agrícola' }
    ];

    return (
      <section className="py-12 sm:py-16 md:py-20 bg-[var(--bg-light)]" data-name="highlights" data-file="components/Highlights.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {highlights.map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6 sm:p-8 shadow-md hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center mb-4 sm:mb-6 bg-[var(--bg-light)]">
                  <div className={`icon-${item.icon} text-2xl sm:text-3xl text-[var(--secondary-color)]`}></div>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[var(--primary-color)] mb-2 sm:mb-3">{item.title}</h3>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Highlights component error:', error);
    return null;
  }
}
