import { sitio } from '@/data/sitio';

// Metadatos completos de una página: título, descripción, URL canónica y la tarjeta
// que se ve al compartir el enlace. Next no combina `openGraph` entre el layout y la
// página (gana el de la página entero), por eso cada página lo arma aquí completo.
// Sin `titulo` se usa el del sitio, sin la plantilla "%s | Eclipse Condos".
export function metadatos({ ruta, titulo, descripcion = sitio.descripcion, imagen = '/images/og/eclipse-condos.jpg', textoImagen = 'El complejo Mareazul y su playa, desde el aire' }) {
    const completo = titulo ? `${titulo} | ${sitio.nombre}` : sitio.titulo;
    const imagenes = [{ url: imagen, width: 1200, height: 630, alt: textoImagen }];
    return {
        title: { absolute: completo },
        description: descripcion,
        alternates: { canonical: ruta },
        openGraph: {
            title: completo,
            description: descripcion,
            url: ruta,
            siteName: sitio.nombre,
            locale: 'es_MX',
            type: 'website',
            images: imagenes,
        },
        twitter: {
            card: 'summary_large_image',
            title: completo,
            description: descripcion,
            images: imagenes,
        },
    };
}
