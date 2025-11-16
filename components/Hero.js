function Hero() {
  try {
    return (
      <section className="relative pt-16 sm:pt-20 min-h-[80vh] sm:min-h-screen flex items-center" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1920&q=80)', backgroundSize: 'cover', backgroundPosition: 'center'}} data-name="hero" data-file="components/Hero.js">
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-24">
          <div className="max-w-full sm:max-w-2xl lg:max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
              Revolucionamos a agricultura angolana com soluções sustentáveis.
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white mb-6 sm:mb-8 leading-relaxed">
              Na Terra Viva, criamos bioinsumos agrícolas que regeneram o solo, reduzem custos e aumentam a produtividade dos agricultores.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a href="about.html" className="btn-primary text-center">Saiba mais sobre nós</a>
              <a href="products.html" className="btn-outline bg-white bg-opacity-20 text-white border-white hover:bg-white hover:text-[var(--primary-color)] text-center">Ver Produtos</a>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}