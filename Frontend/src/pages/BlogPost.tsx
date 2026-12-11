import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import BlogCard from '../components/BlogCard/BlogCard';
import Cta from '../components/CTA/CTA';
import { BLOG } from '../data/siteData';
import { getBlogPost, getBlogPosts, type BlogPostDetail, type BlogPostSummary } from '../lib/api';
import { formatPostDate, themeLabel } from '../lib/blog';
import { renderMarkdown } from '../lib/markdown';
import { SITE_URL, useSeo } from '../lib/seo';
import './pages.css';

type LoadState = 'loading' | 'ready' | 'error';

function absoluteImage(image: string | null): string {
  if (!image) return '';
  if (/^https?:\/\//.test(image)) return image;
  return `${SITE_URL}${image.startsWith('/') ? '' : '/'}${image}`;
}

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState<BlogPostDetail | null>(null);
  const [related, setRelated] = useState<BlogPostSummary[]>([]);
  const [state, setState] = useState<LoadState>(slug ? 'loading' : 'error');
  const path = `/blog/${slug ?? ''}`;

  const coverUrl = post?.image ?? '';
  const coverAbsolute = absoluteImage(post?.image ?? null);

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
        ...(coverAbsolute ? { image: coverAbsolute } : {}),
      }
    : null;

  useSeo({
    title: post ? `${post.title} | Serfletar` : 'Artículo | Serfletar',
    description: post?.excerpt ?? BLOG.indexDescription,
    path,
    type: 'article',
    image: coverAbsolute || undefined,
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

  useEffect(() => {
    if (!post) return;
    getBlogPosts()
      .then((result) => {
        const others = result.filter((item) => item.slug !== post.slug);
        const sameTheme = post.service_slug
          ? others.filter((item) => item.service_slug === post.service_slug)
          : [];
        const shared = others.filter(
          (item) => !sameTheme.includes(item) && item.tags.some((tag) => post.tags.includes(tag)),
        );
        const rest = others.filter((item) => !sameTheme.includes(item) && !shared.includes(item));
        setRelated([...sameTheme, ...shared, ...rest].slice(0, 3));
      })
      .catch(() => setRelated([]));
  }, [post]);

  const theme = post ? themeLabel(post.service_slug) : '';
  const html = useMemo(() => (post ? renderMarkdown(post.body_md) : ''), [post]);

  return (
    <>
      <Header solid={!coverUrl} />
      <main className="page-main">
        {state === 'loading' ? (
          <div className="container blog-post__missing">
            <p className="blog__status">{BLOG.loadingText}</p>
          </div>
        ) : null}

        {state === 'error' ? (
          <div className="container blog-post__missing">
            <h1 className="section-title">{BLOG.notFoundTitle}</h1>
            <p className="section-subtitle">{BLOG.notFoundDescription}</p>
          </div>
        ) : null}

        {state === 'ready' && post ? (
          <>
            <section className={`post-hero ${coverUrl ? 'post-hero--cover' : ''}`}>
              {coverUrl ? (
                <img
                  className="post-hero__img"
                  src={coverUrl}
                  alt={post.image_alt || post.title}
                  fetchPriority="high"
                />
              ) : null}
              <div className="post-hero__overlay" aria-hidden="true" />
              <div className="container post-hero__inner">
                <span className="section-label">{BLOG.postLabel}</span>
                <h1 className="post-hero__title">{post.title}</h1>
                {post.excerpt ? <p className="post-hero__lead">{post.excerpt}</p> : null}
                <div className="post-hero__byline">
                  <span>{post.author || 'Equipo Serfletar'}</span>
                  <span>{formatPostDate(post.published_at)}</span>
                  {post.reading_minutes ? (
                    <span>
                      {post.reading_minutes} {BLOG.readingTime}
                    </span>
                  ) : null}
                </div>
              </div>
            </section>

            <article className="container post-article">
              <aside className="post-rail" aria-label={BLOG.tagsLabel}>
                {theme ? (
                  <>
                    <p className="post-rail__label">{BLOG.themeLabel}</p>
                    <Link
                      to={`/blog?tema=${post.service_slug}`}
                      className="post-rail__theme"
                      aria-label={`${BLOG.themeMore}: ${theme}`}
                    >
                      {theme}
                    </Link>
                    <Link to={`/servicios/${post.service_slug}`} className="post-rail__back">
                      {BLOG.themeService} →
                    </Link>
                  </>
                ) : null}
                <p className="post-rail__label">{BLOG.tagsLabel}</p>
                {post.tags.length > 0 ? (
                  <ul className="post-rail__tags">
                    {post.tags.map((tag) => (
                      <li key={tag} className="post-rail__tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="post-rail__empty">—</p>
                )}
                <Link to="/blog" className="post-rail__back">
                  ← {BLOG.backText}
                </Link>
              </aside>
              <div
                className="blog-post__body post-body"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </article>

            {related.length > 0 ? (
              <section className="post-related" aria-labelledby="post-related-title">
                <div className="container">
                  <h2 id="post-related-title" className="post-related__title">
                    {BLOG.relatedTitle}
                  </h2>
                  <ul className="blog__grid">
                    {related.map((item) => (
                      <BlogCard key={item.slug} post={item} />
                    ))}
                  </ul>
                </div>
              </section>
            ) : null}

            <Cta />
          </>
        ) : null}
      </main>
      <Footer />
    </>
  );
}
