import { departamentos } from '@/data/departamentos';
import { sitio } from '@/data/sitio';

export default function sitemap() {
  const rutas = [
    '/',
    '/departamentos',
    ...departamentos.map((depto) => `/departamentos/${depto.slug}`),
    '/amenidades',
    '/FAQ',
  ];
  return rutas.map((ruta) => ({ url: new URL(ruta, sitio.url).href }));
}
