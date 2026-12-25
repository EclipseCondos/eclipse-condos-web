/** @type {import('next').NextConfig} */
const path = require('path');

const nextConfig = {
  reactStrictMode: true,
  // Solo en desarrollo: permite abrir el servidor desde el teléfono en la red local
  // (http://<IP de la computadora>:3000). Si cambia la IP, actualízala aquí.
  allowedDevOrigins: ['192.168.1.61'],
  turbopack: {}, // provide an explicit turbopack config to allow using a custom webpack config
  
  // Direcciones del sitio de Wix (inventario de su sitemap.xml, 25 dic 2026) y páginas
  // que cambiaron de lugar. Next responde 308, el equivalente permanente de 301 (RN-7, #10).
  async redirects() {
    const casas = ['arena', 'sol', 'luna', 'mar', 'tierra'];
    return [
      { source: '/projects-1', destination: '/departamentos', permanent: true },
      ...casas.map((casa) => ({
        source: `/projects-1/eclipse-de-${casa}`,
        destination: `/departamentos/eclipse-${casa}`,
        permanent: true,
      })),
      { source: '/explore', destination: '/departamentos', permanent: true },
      { source: '/booking-engine', destination: '/departamentos', permanent: true },
      { source: '/general-1', destination: '/amenidades', permanent: true },
      { source: '/actividades', destination: '/amenidades', permanent: true },
    ];
  },

  // Headers optimizados para archivos multimedia
  async headers() {
    return [
      {
        source: '/videos/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          {
            key: 'Accept-Ranges',
            value: 'bytes',
          },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      // Alias para el frontend (@/) - Solo cliente Next.js
      '@': path.resolve(__dirname, './'),
      '@/components': path.resolve(__dirname, './src/components'),
      '@/services': path.resolve(__dirname, './src/services'),
      '@/utils': path.resolve(__dirname, './src/utils'),
      '@/styles': path.resolve(__dirname, './styles'),
      '@/public': path.resolve(__dirname, './public'),
      
      // Alias para el origen del monorepo (~/)
      '~': path.resolve(__dirname, '../../'),
      '~/apps': path.resolve(__dirname, '../../apps'),
      '~/backend': path.resolve(__dirname, '../../apps/backend'),
      '~/frontend': path.resolve(__dirname, '../../apps/frontend'),
      '~/docs': path.resolve(__dirname, '../../Docs'),
      '~/infra': path.resolve(__dirname, '../../infra'),
    };
    return config;
  },
}

module.exports = nextConfig
