import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import { BLOG } from '../data/siteData';
import { getBlogPosts, type BlogPostSummary } from '../lib/api';
import { useSeo } from '../lib/seo';
import './pages.css';

type LoadState = 'loading' | 'ready' | 'error';

function formatDate(value: string | null): string {
  if (!value) return '';
  return new Date(value).toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function BlogIndex() {
  const [posts, setPosts] = useState<BlogPostSummary[]>([]);
  const [state, setState] = useState<LoadState>('loading');

  useSeo({
    title: 'Blog | Serfletar',
    description: BLOG.indexDescription,
    path: '/blog',
  });

  useEffect(() => {
    getBlogPosts()
      .then((result) => {
        setPosts(result);
        setState('ready');
      })
      .catch(() => setState('error'));
  }, []);

  return (
    <>
      <Header />
      <main className="page-shell">
        <div className="container">
          <span className="section-label">Serfletar</span>
          <h1 className="section-title">{BLOG.indexTitle}</h1>
          <p className="section-subtitle">{BLOG.indexSubtitle}</p>

          {state === 'loading' ? <p className="blog__status">{BLOG.loadingText}</p> : null}
          {state === 'error' ? <p className="blog__status blog__status--error">{BLOG.errorText}</p> : null}
          {state === 'ready' && posts.length === 0 ? (
            <p className="blog__status">{BLOG.emptyText}</p>
          ) : null}

          {state === 'ready' && posts.length > 0 ? (
            <ul className="blog__grid">
              {posts.map((post) => (
                <li key={post.slug} className="blog__card">
                  <Link to={`/blog/${post.slug}`} className="blog__card-link">
                    <span className="blog__card-date">{formatDate(post.published_at)}</span>
                    <h2 className="blog__card-title">{post.title}</h2>
                    <p className="blog__card-excerpt">{post.excerpt}</p>
                    {post.tags.length > 0 ? (
                      <span className="blog__card-tags">{post.tags.join(' · ')}</span>
                    ) : null}
                    <span className="blog__card-more">{BLOG.readMore} →</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </main>
      <Footer />
    </>
  );
}
