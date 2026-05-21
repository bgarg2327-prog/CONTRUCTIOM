export const PHONE_DISPLAY = "+91 98964 55595";
export const PHONE_TEL = "+919896455595";
export const WHATSAPP = "919896455595";

export const buildWhatsAppLink = (text: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
