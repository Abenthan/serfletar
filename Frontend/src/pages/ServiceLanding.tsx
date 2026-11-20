import { useParams } from 'react-router-dom';
import { SERVICES } from '../data/siteData';
import PlaceholderPage from './PlaceholderPage';

export default function ServiceLanding() {
  const { slug } = useParams();
  const service = SERVICES.find((item) => item.slug === slug);

  return (
    <PlaceholderPage
      title={service?.title ?? 'Servicio'}
      description={service?.description ?? 'Contenido pendiente de publicación.'}
      path={`/servicios/${slug ?? ''}`}
    />
  );
}
