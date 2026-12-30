import Faq from './Faq';
import { metadatos } from '@/lib/metadatos';

export const metadata = metadatos({
  ruta: '/FAQ',
  titulo: 'Preguntas Frecuentes',
  descripcion: 'Respuestas sobre los departamentos de Eclipse Condos en Mareazul: servicios, políticas, ubicación y amenidades.',
});

export default function Pagina() {
  return <Faq />;
}
