export const CONTACT_EMAIL = 'info@mtrdesign.me';
export const WHATSAPP_NUMBER = '393793603321';
export const PHONE_LINK = '+393793603321';

export function createWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
