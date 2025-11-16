/**
 * Header Component
 * 
 * Componente de cabeçalho fixo que aparece em todas as páginas
 * Inclui o logo, nome da empresa e menu de navegação
 * 
 * Para alterar o logo:
 * 1. Carregue a nova imagem no asset "terra-viva-logo.json"
 * 2. Ou altere diretamente o URL na tag <img> abaixo (linha com src="...")
 * 
 * Para alterar as cores:
 * - Edite as variáveis CSS no <style> de cada página HTML
 * - --primary-color: cor principal (verde escuro)
 * - --secondary-color: cor secundária (verde claro)
 */
function Header() {
  // Estado para controlar se o menu mobile está aberto ou fechado
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  try {
    // Detecta qual página está atualmente ativa para destacar no menu
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    return (
      <header className="bg-white shadow-sm fixed w-full top-0 z-50" data-name="header" data-file="components/Header.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo e nome da empresa */}
            <div className="flex items-center">
              <a href="index.html" className="flex items-center space-x-3">
                {/* Logo Terra Viva - Para alterar, substitua o URL abaixo */}
                <img 
                  src="https://app.trickle.so/storage/public/images/usr_17bcc13f58000001/12f5108d-953d-4903-9662-5719b8e484ec.Logotipo-TerraViva (2)" 
                  alt="Terra Viva Logo" 
                  className="h-12 w-auto"
                />
              </a>
            </div>

            {/* Menu de navegação para desktop (escondido em mobile) */}
            <nav className="hidden md:flex space-x-8">
              {/* Link para página inicial - destacado quando ativo */}
              <a href="index.html" className={`text-lg font-medium transition-colors ${currentPage === 'index.html' ? 'text-[var(--secondary-color)]' : 'text-gray-700 hover:text-[var(--secondary-color)]'}`}>Início</a>
              {/* Link para página Sobre Nós */}
              <a href="about.html" className={`text-lg font-medium transition-colors ${currentPage === 'about.html' ? 'text-[var(--secondary-color)]' : 'text-gray-700 hover:text-[var(--secondary-color)]'}`}>Sobre Nós</a>
              {/* Link para página de Produtos */}
              <a href="products.html" className={`text-lg font-medium transition-colors ${currentPage === 'products.html' ? 'text-[var(--secondary-color)]' : 'text-gray-700 hover:text-[var(--secondary-color)]'}`}>Produtos</a>
              {/* Link para página de Impacto */}
              <a href="impact.html" className={`text-lg font-medium transition-colors ${currentPage === 'impact.html' ? 'text-[var(--secondary-color)]' : 'text-gray-700 hover:text-[var(--secondary-color)]'}`}>Impacto</a>
              {/* Link para página de Contacto */}
              <a href="contact.html" className={`text-lg font-medium transition-colors ${currentPage === 'contact.html' ? 'text-[var(--secondary-color)]' : 'text-gray-700 hover:text-[var(--secondary-color)]'}`}>Contactar</a>
            </nav>

            {/* Botão de menu hamburguer para mobile */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-gray-700">
              <div className={`icon-${isMenuOpen ? 'x' : 'menu'} text-2xl`}></div>
            </button>
          </div>
        </div>

        {/* Menu mobile - aparece apenas quando isMenuOpen é true */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <nav className="px-4 pt-2 pb-4 space-y-2">
              {/* Links de navegação empilhados verticalmente para mobile */}
              <a href="index.html" className="block py-2 text-lg font-medium text-gray-700 hover:text-[var(--secondary-color)]">Início</a>
              <a href="about.html" className="block py-2 text-lg font-medium text-gray-700 hover:text-[var(--secondary-color)]">Sobre Nós</a>
              <a href="products.html" className="block py-2 text-lg font-medium text-gray-700 hover:text-[var(--secondary-color)]">Produtos</a>
              <a href="impact.html" className="block py-2 text-lg font-medium text-gray-700 hover:text-[var(--secondary-color)]">Impacto</a>
              <a href="contact.html" className="block py-2 text-lg font-medium text-gray-700 hover:text-[var(--secondary-color)]">Contactar</a>
            </nav>
          </div>
        )}
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}