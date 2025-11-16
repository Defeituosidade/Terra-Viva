function ProductsContent() {
  try {
    const products = [
      {
        icon: 'droplet',
        title: 'Biofertilizante Líquido',
        description: 'Reforça a nutrição das plantas e melhora a absorção de nutrientes através de microrganismos benéficos.',
        benefits: ['Aumenta produtividade', 'Melhora qualidade', 'Reduz custos']
      },
      {
        icon: 'flower-2',
        title: 'Composto Orgânico',
        description: 'Revitaliza o solo e melhora a estrutura agrícola, promovendo maior retenção de água e nutrientes.',
        benefits: ['Regenera solo', 'Aumenta fertilidade', 'Sustentável']
      }
    ];

    return (
      <div data-name="products-content" data-file="components/ProductsContent.js">
        <section className="pt-32 pb-20 bg-gradient-to-b from-[var(--bg-light)] to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-5xl font-bold text-[var(--primary-color)] mb-6">Produtos e Serviços</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Os bioinsumos Terra Viva são criados a partir de resíduos orgânicos cuidadosamente transformados em produtos de alta eficácia, que regeneram o solo e fortalecem as culturas.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 mb-20 max-w-5xl mx-auto">
              {products.map((product, index) => (
                <div key={index} className="bg-white rounded-2xl p-10 shadow-lg hover:shadow-xl transition-all">
                  <div className="w-24 h-24 rounded-xl flex items-center justify-center mb-6 bg-[var(--bg-light)] mx-auto">
                    <div className={`icon-${product.icon} text-5xl text-[var(--secondary-color)]`}></div>
                  </div>
                  <h3 className="text-3xl font-bold text-[var(--primary-color)] mb-4 text-center">{product.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed text-center">{product.description}</p>
                  <div className="space-y-3">
                    {product.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center text-gray-700">
                        <div className="icon-check text-xl text-[var(--secondary-color)] mr-3"></div>
                        <span className="text-lg">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[var(--primary-color)] rounded-2xl p-12 text-white text-center">
              <h2 className="text-3xl font-bold mb-4">Vantagens Competitivas</h2>
              <div className="grid md:grid-cols-3 gap-8 mt-8">
                <div>
                  <div className="text-4xl font-bold text-[var(--secondary-color)] mb-2">100%</div>
                  <p className="text-lg">Sustentável e Natural</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-[var(--secondary-color)] mb-2">-40%</div>
                  <p className="text-lg">Redução de Custos</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-[var(--secondary-color)] mb-2">+50%</div>
                  <p className="text-lg">Aumento de Produtividade</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  } catch (error) {
    console.error('ProductsContent component error:', error);
    return null;
  }
}
