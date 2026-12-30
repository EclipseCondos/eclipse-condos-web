import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import Navbar from '@/components/Navbar/Navbar';
import VideoFondo from '@/components/VideoFondo/VideoFondo';
import Redes from '@/components/Redes/Redes';
import styles from '@/styles/Home/home.module.css';
import { departamentos } from '@/data/departamentos';
import { sitio } from '@/data/sitio';

// Next la descarga al compilar y la sirve desde el propio dominio: Google no ve a los visitantes
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
}

// Base de todas las páginas. Título, descripción y tarjeta para compartir: src/lib/metadatos.js
export const metadata = {
  metadataBase: new URL(sitio.url),
  title: sitio.titulo,
  description: sitio.descripcion,
  keywords: ['Eclipse Condos', 'condominios', 'Playa del Carmen', 'Mareazul', 'lujo', 'departamentos'],
  authors: [{ name: 'Eclipse Condos' }],
  creator: 'Eclipse Condos',
  publisher: 'Eclipse Condos',
  robots: 'index, follow',
  icons: {
    icon: [
      { url: '/images/logo/Eclipse Condos Icon (white).png', sizes: '32x32', type: 'image/png' },
      { url: '/images/logo/Eclipse Condos Icon (white).png', sizes: '16x16', type: 'image/png' }
    ],
    shortcut: '/images/logo/Eclipse Condos Icon (white).png',
    apple: '/images/logo/Eclipse Condos Icon (white).png',
  },
  manifest: '/manifest.json',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={inter.variable}>
      <body>
        <Navbar />
        <VideoFondo className={styles.homeVideo} />
        <main>{children}</main>
        <Redes casas={departamentos.map(({ slug, nombre }) => ({ slug, nombre }))} />
      </body>
    </html>
  )
}
