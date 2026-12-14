const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || '34691269453').replace(/\D/g, '')

export const whatsappUrl = `https://wa.me/${whatsappNumber}`
