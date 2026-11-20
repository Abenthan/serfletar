import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import { BLOG } from '../data/siteData';
import { getBlogPost, type BlogPostDetail } from '../lib/api';
import { useSeo } from '../lib/seo';
import './pages.css';

const SITE_URL = 'https://serfletar.com';
type LoadState = 'loading' | 'ready' | 'error';

function formatDate(value: string | null): string {
  if (!value) return '';
  return new Date(value).toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState<BlogPostDetail | null>(null);
  const [state, setState] = useState<LoadState>(slug ? 'loading' : 'error');
  const path = `/blog/${slug ?? ''}`;

  const jsonLd = post
    ? {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        datePublished: post.published_at ?? post.updated_at,
        dateModified: post.updated_at,
        author: { '@type': 'Organization', name: post.author || 'Serfletar' },
        publisher: { '@type': 'Organization', name: 'Serfletar S.A.S.' },
        mainEntityOfPage: `${SITE_URL}${path}`,
        ...(post.image ? { image: post.image } : {}),
      }
    : null;

  useSeo({
    title: post ? `${post.title} | Serfletar` : 'Artículo | Serfletar',
    description: post?.excerpt ?? BLOG.indexDescription,
    path,
    type: 'article',
    image: post?.image ?? undefined,
    noindex: state === 'error',
    jsonLd,
  });

  useEffect(() => {
    if (!slug) return;
    getBlogPost(slug)
      .then((result) => {
        setPost(result);
        setState('ready');
      })
      .catch(() => setState('error'));
  }, [slug]);

  const html = useMemo(() => {
    if (!post) return '';
    return DOMPurify.sanitize(String(marked.parse(post.body_md, { async: false })));
  }, [post]);

  return (
    <>
      <Header />
      <main className="page-shell">
        <div className="container blog-post">
          <Link to="/blog" className="blog-post__back">
            ← {BLOG.backText}
          </Link>

          {state === 'loading' ? <p className="blog__status">{BLOG.loadingText}</p> : null}
          {state === 'error' ? (
            <div className="blog-post__missing">
              <h1 className="section-title">{BLOG.notFoundTitle}</h1>
              <p className="section-subtitle">{BLOG.notFoundDescription}</p>
            </div>
          ) : null}

          {state === 'ready' && post ? (
            <article>
              <span className="section-label">Blog</span>
              <h1 className="blog-post__title">{post.title}</h1>
              <div className="blog-post__meta">
                <span>{post.author || 'Equipo Serfletar'}</span>
                <span>{formatDate(post.published_at)}</span>
              </div>
              {post.excerpt ? <p className="blog-post__excerpt">{post.excerpt}</p> : null}
              <div className="blog-post__body" dangerouslySetInnerHTML={{ __html: html }} />
            </article>
          ) : null}
        </div>
      </main>
      <Footer />
    </>
  );
}
