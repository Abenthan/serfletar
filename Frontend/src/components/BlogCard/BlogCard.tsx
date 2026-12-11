import { Link } from 'react-router-dom';
import { BLOG } from '../../data/siteData';
import type { BlogPostSummary } from '../../lib/api';
import { formatPostDate, themeLabel } from '../../lib/blog';
import '../../pages/pages.css';

type BlogCardProps = {
  post: BlogPostSummary;
  featured?: boolean;
};

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  const theme = themeLabel(post.service_slug);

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
        {theme ? <span className="blog__card-theme">{theme}</span> : null}
        <span className="blog__card-date">
          {formatPostDate(post.published_at)}
          {post.reading_minutes ? ` · ${post.reading_minutes} ${BLOG.readingTime}` : ''}
        </span>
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
