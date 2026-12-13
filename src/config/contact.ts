const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP;

if (!whatsapp) {
  throw new Error('Missing required environment variable: NEXT_PUBLIC_WHATSAPP');
}

export const contactConfig = {
  email: 'realinovbussines@gmail.com',
  whatsapp,
  whatsappUrl: `https://wa.me/${whatsapp}?text=Hola%2C%20quiero%20conocer%20m%C3%A1s%20sobre%20las%20soluciones%20tecnol%C3%B3gicas%20de%20REALINOV.`,
};