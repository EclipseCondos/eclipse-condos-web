// Datos del sitio que usan los metadatos, el sitemap y robots.txt.
// SITE_URL (variable de entorno opcional, sin barra final) sirve para que una vista
// previa genere sus enlaces con su propio dominio; sin ella se usa el definitivo.
export const sitio = {
    url: process.env.SITE_URL || 'https://eclipsecondosmexico.com',
    nombre: 'Eclipse Condos',
    titulo: 'Eclipse Condos - Condominios de Lujo en Playa del Carmen',
    descripcion: 'Condominios de lujo en Mareazul, Playa del Carmen. Vive la experiencia única de Eclipse Condos con los departamentos Arena, Sol, Luna, Mar y Tierra.',
};
