import { Link } from 'react-router-dom';
import { BLOG } from '../../data/siteData';
import type { BlogPostSummary } from '../../lib/api';
import '../../pages/pages.css';

function formatDate(value: string | null): string {
  if (!value) return '';
  return new Date(value).toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

type BlogCardProps = {
  post: BlogPostSummary;
  featured?: boolean;
};

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  return (
    <li className={`blog__card ${featured ? 'blog__card--featured' : ''}`}>
      <Link to={`/blog/${post.slug}`} className="blog__card-link">
        {post.image ? (
          <img
            className="blog__card-media"
            src={post.image}
            alt={post.image_alt || post.title}
            loading={featured ? undefined : 'lazy'}
            decoding="async"
          />
        ) : (
          <span className="blog__card-media blog__card-media--empty" aria-hidden="true" />
        )}
        <span className="blog__card-date">{formatDate(post.published_at)}</span>
        <h2 className="blog__card-title">{post.title}</h2>
        <p className="blog__card-excerpt">{post.excerpt}</p>
        {post.tags.length > 0 ? (
          <span className="blog__card-tags">{post.tags.join(' · ')}</span>
        ) : null}
        <span className="blog__card-more">{BLOG.readMore} →</span>
      </Link>
    </li>
  );
}
