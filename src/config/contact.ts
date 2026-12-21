export const CONTACT_CONFIG = {
  whatsappNumber: "5541920048382",
  whatsappLink: "https://wa.me/5541920048382",
  defaultMessage: "Olá! Quero saber como a Acelero pode estruturar o comercial da minha empresa"
};

// Função helper para gerar link com mensagem personalizada
export const getWhatsAppLink = (message?: string) => {
  const encodedMessage = encodeURIComponent(message || CONTACT_CONFIG.defaultMessage);
  return `${CONTACT_CONFIG.whatsappLink}?text=${encodedMessage}`;
};
