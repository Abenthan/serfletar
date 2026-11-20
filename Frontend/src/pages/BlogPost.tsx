import { useParams } from 'react-router-dom';
import PlaceholderPage from './PlaceholderPage';

export default function BlogPost() {
  const { slug } = useParams();

  return (
    <PlaceholderPage
      title="Artículo"
      description="Contenido pendiente de publicación."
      path={`/blog/${slug ?? ''}`}
    />
  );
}
