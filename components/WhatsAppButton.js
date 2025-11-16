function WhatsAppButton() {
  try {
    return (
      <a href="https://wa.me/244951634778" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-all hover:scale-110 z-50" data-name="whatsapp-button" data-file="components/WhatsAppButton.js">
        <div className="icon-message-circle text-3xl text-white"></div>
      </a>
    );
  } catch (error) {
    console.error('WhatsAppButton component error:', error);
    return null;

  }
}
