import styles from '@/styles/Home/aboutus.module.css';
import { metadatos } from '@/lib/metadatos';

export const metadata = metadatos({
  ruta: '/amenidades',
  titulo: 'Amenidades',
  descripcion: 'Amenidades del complejo Mareazul en Playa del Carmen para los huéspedes de Eclipse Condos.',
});

export default function Amenidades() {
  return (
    <div>
      <h1 className={styles.titleWord}>Amenidades</h1>
    </div>
  );
}
