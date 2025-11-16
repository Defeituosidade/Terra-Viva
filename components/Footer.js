/**
 * Footer Component
 * 
 * Rodapé do site que aparece em todas as páginas
 * Contém logo, slogan, links rápidos, informações de contacto e redes sociais
 * 
 * Para alterar o logo:
 * 1. Carregue a nova imagem no asset "terra-viva-logo.json"
 * 2. Ou altere diretamente o URL na tag <img> abaixo
 * 
 * Para alterar informações de contacto:
 * - Email: procure "terravivaofc@gmail.com" e substitua
 * - Telefone: procure "+244 951 634 778" e substitua
 * - Localização: procure "Luanda, Angola" e substitua
 * 
 * Para alterar a cor do footer:
 * - Edite --primary-color no <style> das páginas HTML
 */
function Footer() {
  try {
    return (
      <footer className="bg-[var(--primary-color)] text-white py-8 sm:py-10 md:py-12" data-name="footer" data-file="components/Footer.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
            {/* Coluna 1: Logo, slogan e redes sociais */}
            <div className="sm:col-span-2">
              <div className="flex items-center space-x-3 mb-3 sm:mb-4">
                {/* Logo Terra Viva - Para alterar, substitua o URL abaixo */}
                <img 
                  src="https://app.trickle.so/storage/public/images/usr_17bcc13f58000001/12f5108d-953d-4903-9662-5719b8e484ec.Logotipo-TerraViva (2)" 
                  alt="Terra Viva Logo" 
                  className="h-8 sm:h-10 w-auto"
                />
              </div>
              {/* Slogan da empresa */}
              <p className="text-gray-300 mb-3 sm:mb-4 text-sm sm:text-base">Transformamos resíduos em produtividade.</p>
              {/* Ícones de redes sociais - Para adicionar links reais, substitua "#" pelo URL */}
              <div className="flex space-x-4">
                <a href="#" className="text-white hover:text-[var(--secondary-color)] transition-colors">
                  <div className="icon-facebook text-2xl"></div>
                </a>
                <a href="#" className="text-white hover:text-[var(--secondary-color)] transition-colors">
                  <div className="icon-instagram text-2xl"></div>
                </a>
              </div>
            </div>
            
            {/* Coluna 2: Links rápidos para navegação */}
            <div>
              <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-sm sm:text-base">
                <li><a href="about.html" className="text-gray-300 hover:text-white transition-colors">Sobre Nós</a></li>
                <li><a href="products.html" className="text-gray-300 hover:text-white transition-colors">Produtos</a></li>
                <li><a href="impact.html" className="text-gray-300 hover:text-white transition-colors">Impacto</a></li>
                <li><a href="contact.html" className="text-gray-300 hover:text-white transition-colors">Contactos</a></li>
              </ul>
            </div>

            {/* Coluna 3: Informações de contacto - Altere aqui para atualizar */}
            <div>
              <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Contactos</h4>
              <ul className="space-y-2 sm:space-y-3 text-gray-300 text-sm sm:text-base">
                {/* Email - Para alterar, substitua terravivaofc@gmail.com */}
                <li className="flex items-start">
                  <div className="icon-mail text-lg mt-1 mr-2"></div>
                  <span>terravivaofc@gmail.com</span>
                </li>
                {/* Telefone - Para alterar, substitua o número */}
                <li className="flex items-start">
                  <div className="icon-phone text-lg mt-1 mr-2"></div>
                  <span>+244 951 634 778</span>
                </li>
                {/* Localização - Para alterar, substitua Luanda, Angola */}
                <li className="flex items-start">
                  <div className="icon-map-pin text-lg mt-1 mr-2"></div>
                  <span>Luanda, Angola</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Linha de copyright - O ano é atualizado automaticamente */}
          <div className="border-t border-gray-600 pt-6 sm:pt-8 text-center text-gray-300">
            <p className="text-sm sm:text-base">&copy; 2025 Terra Viva NVA. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}