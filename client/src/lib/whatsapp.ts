/**
 * WhatsApp Integration Utilities
 * Handles URL encoding and wa.me link generation for NetBXL
 */

const WHATSAPP_NUMBER = "32465826116";

/**
 * Creates a WhatsApp wa.me link with pre-filled message
 * @param message - The message to pre-fill (will be URL encoded)
 * @returns Complete wa.me URL
 */
export function createWhatsAppLink(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

/**
 * Pre-defined WhatsApp message templates
 */
export const WhatsAppMessages = {
  hero: () =>
    createWhatsAppLink(
      "Olá! Vim pelo site NetBXL. Quero internet/chip na Bélgica. Tenho passaporte brasileiro: _____. Quero: (chip/wifi/ambos)."
    ),

  offerGigaInternet: () =>
    createWhatsAppLink(
      "Olá! Quero a oferta do Giga Internet (€49 por 12 meses). Meu endereço é: _____. Tenho WallBox/cabos em casa? Posso enviar foto. Quero instalação: (o quanto antes/normal)."
    ),

  chipWithoutWifi: (plan: string, qty: string) =>
    createWhatsAppLink(
      `Olá! Quero ${plan}. Sem pacote Wi-Fi. Quantidade de chips: ${qty}. Quero portabilidade do meu número +32: (Sim/Não/Ainda não sei). Tenho passaporte brasileiro: (Sim/Não). Meu endereço: _____.`
    ),

  chipWithWifi: (plan: string, qty: string) =>
    createWhatsAppLink(
      `Olá! Quero Giga Internet + ${plan}. Quantidade de chips: ${qty}. Quero portabilidade do meu número +32: (Sim/Não/Ainda não sei). Tenho passaporte brasileiro: (Sim/Não). Meu endereço: _____. Tenho WallBox/cabos? Posso enviar foto.`
    ),

  generic: () =>
    createWhatsAppLink(
      "Olá! Vim pelo site NetBXL. Gostaria de mais informações sobre internet e chips na Bélgica."
    ),
};

/**
 * Creates a custom WhatsApp link from form data
 */
export function createFormWhatsAppLink(formData: {
  wants: string;
  plan: string;
  chips: string;
  portability: string;
  passport: string;
  address: string;
  installation: string;
}): string {
  const message = `Olá! Vim pelo site NetBXL.
Quero: ${formData.wants}
Plano: ${formData.plan}
Chips: ${formData.chips}
Portabilidade (+32): ${formData.portability}
Passaporte brasileiro: ${formData.passport}
Endereço: ${formData.address}
Instalação (WallBox/cabos / foto): ${formData.installation}`;

  return createWhatsAppLink(message);
}
