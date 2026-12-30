// Contacto general de Eclipse Condos. Instagram es la única red social oficial (RN-4).
// El número de WhatsApp solo se escribe aquí; departamentos.js y la FAQ lo toman de este archivo.
export const contacto = {
    instagram: 'https://www.instagram.com/eclipsecondos/',
    whatsapp: 'https://wa.me/528182805754',
    correo: 'eclipsecondominios@gmail.com',
};

// Abre WhatsApp con el mensaje ya escrito: por la casa si se da su nombre, o general.
// Los textos solo se escriben aquí; los usan la FAQ, /departamentos, cada casa y el botón flotante.
export function enlaceWhatsapp(nombreCasa) {
    const mensaje = nombreCasa
        ? `Hola, me interesa el departamento ${nombreCasa}`
        : 'Hola, tengo una pregunta sobre Eclipse Condos';
    return `${contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
