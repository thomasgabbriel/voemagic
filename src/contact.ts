const mainNumber = '34655811291'
const testNumber = import.meta.env.DEV ? import.meta.env.VITE_WHATSAPP_NUMBER : undefined

export const whatsappUrl = `https://wa.me/${testNumber?.replace(/\D/g, '') || mainNumber}`
