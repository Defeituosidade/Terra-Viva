/**
 * ContactContent Component
 * 
 * Página de contacto com formulário e informações
 * 
 * Para alterar o email de destino:
 * - Procure "terravivaofc@gmail.com" na função handleSubmit
 * - Também atualize nas informações de contacto exibidas
 * 
 * Para alterar telefone ou localização:
 * - Procure os valores nas informações de contacto e substitua
 */
function ContactContent() {
  // Estados para armazenar dados do formulário e status de envio
  const [formData, setFormData] = React.useState({ name: '', email: '', message: '' });
  const [status, setStatus] = React.useState('');

  // Função para enviar o formulário por email
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Construir o corpo do email com os dados do formulário
    const emailSubject = encodeURIComponent('Contacto do Website Terra Viva');
    const emailBody = encodeURIComponent(
      `Nome: ${formData.name}\n` +
      `Email: ${formData.email}\n\n` +
      `Mensagem:\n${formData.message}`
    );
    
    // Email de destino - ALTERE AQUI para mudar o email de recepção
    const destinationEmail = 'terravivaofc@gmail.com';
    
    // Abrir cliente de email do utilizador com os dados preenchidos
    window.location.href = `mailto:${destinationEmail}?subject=${emailSubject}&body=${emailBody}`;
    
    // Mostrar mensagem de sucesso
    setStatus('A abrir o seu cliente de email...');
    
    // Limpar formulário após 2 segundos
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setStatus('');
    }, 2000);
  };

  try {
    return (
      <div data-name="contact-content" data-file="components/ContactContent.js">
        <section className="pt-32 pb-20 bg-gradient-to-b from-[var(--bg-light)] to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-5xl font-bold text-[var(--primary-color)] mb-6">Contactos</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Entre em contacto connosco. Estamos prontos para ajudar!
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
            {/* Coluna esquerda: Informações de contacto */}
            <div>
              <h2 className="text-3xl font-bold text-[var(--primary-color)] mb-8">Informações de Contacto</h2>
              <div className="space-y-6">
                {/* Email - Para alterar, substitua terravivaofc@gmail.com */}
                <div className="flex items-start">
                  <div className="w-14 h-14 rounded-lg flex items-center justify-center bg-[var(--bg-light)] mr-4">
                    <div className="icon-mail text-2xl text-[var(--secondary-color)]"></div>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-600">terravivaofc@gmail.com</p>
                  </div>
                </div>

                {/* Telefone - Para alterar, substitua o número */}
                <div className="flex items-start">
                  <div className="w-14 h-14 rounded-lg flex items-center justify-center bg-[var(--bg-light)] mr-4">
                    <div className="icon-phone text-2xl text-[var(--secondary-color)]"></div>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Telefone</h3>
                    <p className="text-gray-600">+244 951 634 778</p>
                  </div>
                </div>

                {/* Localização - Para alterar, substitua Luanda, Angola */}
                <div className="flex items-start">
                  <div className="w-14 h-14 rounded-lg flex items-center justify-center bg-[var(--bg-light)] mr-4">
                    <div className="icon-map-pin text-2xl text-[var(--secondary-color)]"></div>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Localização</h3>
                    <p className="text-gray-600">Luanda, Angola</p>
                  </div>
                </div>
              </div>

              {/* Redes sociais - Para adicionar links reais, substitua "#" pelo URL */}
              <div className="mt-8">
                <h3 className="font-bold text-gray-900 mb-4">Redes Sociais</h3>
                <div className="flex space-x-4">
                  <a href="#" className="w-12 h-12 rounded-lg flex items-center justify-center bg-[var(--secondary-color)] hover:bg-[var(--primary-color)] transition-colors">
                    <div className="icon-facebook text-xl text-white"></div>
                  </a>
                  <a href="#" className="w-12 h-12 rounded-lg flex items-center justify-center bg-[var(--secondary-color)] hover:bg-[var(--primary-color)] transition-colors">
                    <div className="icon-instagram text-xl text-white"></div>
                  </a>
                </div>
              </div>
            </div>

            {/* Coluna direita: Formulário de contacto */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-[var(--primary-color)] mb-6">Envie-nos uma Mensagem</h2>
              {/* Formulário - ao submeter, abre o cliente de email com os dados preenchidos */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Campo Nome */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Nome</label>
                  <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--secondary-color)]" />
                </div>
                {/* Campo Email */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email</label>
                  <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--secondary-color)]" />
                </div>
                {/* Campo Mensagem */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Mensagem</label>
                  <textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} required rows="5" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--secondary-color)]"></textarea>
                </div>
                {/* Botão de envio */}
                <button type="submit" className="btn-primary w-full">Enviar Mensagem</button>
                {/* Mensagem de status após submissão */}
                {status && <p className="text-[var(--secondary-color)] text-center font-medium">{status}</p>}
              </form>
            </div>
            </div>
          </div>
        </section>
      </div>
    );
  } catch (error) {
    console.error('ContactContent component error:', error);
    return null;
  }
}