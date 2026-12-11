import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import BlogCard from '../components/BlogCard/BlogCard';
import Cta from '../components/CTA/CTA';
import { BLOG, BLOG_THEMES } from '../data/siteData';
import { getBlogPosts, type BlogPostSummary } from '../lib/api';
import { normalizeText } from '../lib/blog';
import { useSeo } from '../lib/seo';
import './pages.css';

type LoadState = 'loading' | 'ready' | 'error';
type SortOrder = 'recientes' | 'antiguos';

function timestamp(post: BlogPostSummary): number {
  return new Date(post.published_at ?? post.updated_at).getTime();
}

export default function BlogIndex() {
  const [posts, setPosts] = useState<BlogPostSummary[]>([]);
  const [state, setState] = useState<LoadState>('loading');
  const [searchParams, setSearchParams] = useSearchParams();

  const theme = searchParams.get('tema') ?? '';
  const query = searchParams.get('q') ?? '';
  const order: SortOrder = searchParams.get('orden') === 'antiguos' ? 'antiguos' : 'recientes';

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

  const themeCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      if (post.service_slug) counts.set(post.service_slug, (counts.get(post.service_slug) ?? 0) + 1);
    }
    return counts;
  }, [posts]);

  const availableThemes = BLOG_THEMES.filter((item) => themeCounts.has(item.slug));
  const activeTheme = themeCounts.has(theme) ? theme : '';

  const visible = useMemo(() => {
    const terms = normalizeText(query).split(/\s+/).filter(Boolean);
    const filtered = posts.filter((post) => {
      if (activeTheme && post.service_slug !== activeTheme) return false;
      if (!terms.length) return true;
      const haystack = normalizeText([post.title, post.excerpt, ...post.tags].join(' '));
      return terms.every((term) => haystack.includes(term));
    });
    const direction = order === 'antiguos' ? 1 : -1;
    return [...filtered].sort((a, b) => direction * (timestamp(a) - timestamp(b)));
  }, [posts, activeTheme, query, order]);

  const filtersActive = Boolean(activeTheme || query.trim());
  const showFeatured = !filtersActive && order === 'recientes';

  const updateParam = (key: string, value: string) => {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: key === 'q' },
    );
  };

  const clearFilters = () => setSearchParams({});

  return (
    <>
      <Header />
      <main className="page-main">
        <section className="blog-masthead">
          <div className="container">
            <span className="section-label">Serfletar</span>
            <h1 className="blog-masthead__title">{BLOG.indexTitle}</h1>
            <p className="blog-masthead__subtitle">{BLOG.indexSubtitle}</p>
          </div>
        </section>

        <section className="blog-index">
          <div className="container">
            {state === 'loading' ? <p className="blog__status">{BLOG.loadingText}</p> : null}
            {state === 'error' ? (
              <p className="blog__status blog__status--error">{BLOG.errorText}</p>
            ) : null}
            {state === 'ready' && posts.length === 0 ? (
              <p className="blog__status">{BLOG.emptyText}</p>
            ) : null}

            {state === 'ready' && posts.length > 0 ? (
              <>
                <div className="blog-filters">
                  <div className="blog-filters__row">
                    <label className="blog-filters__field blog-filters__field--search">
                      <span className="blog-filters__label">{BLOG.searchLabel}</span>
                      <input
                        type="search"
                        className="blog-filters__input"
                        placeholder={BLOG.searchPlaceholder}
                        value={query}
                        onChange={(event) => updateParam('q', event.target.value)}
                      />
                    </label>
                    <label className="blog-filters__field">
                      <span className="blog-filters__label">{BLOG.sortLabel}</span>
                      <select
                        className="blog-filters__input"
                        value={order}
                        onChange={(event) =>
                          updateParam('orden', event.target.value === 'antiguos' ? 'antiguos' : '')
                        }
                      >
                        <option value="recientes">{BLOG.sortNewest}</option>
                        <option value="antiguos">{BLOG.sortOldest}</option>
                      </select>
                    </label>
                  </div>

                  {availableThemes.length > 0 ? (
                    <div className="blog-filters__themes" role="group" aria-label={BLOG.themesLabel}>
                      <button
                        type="button"
                        className="blog-filters__chip"
                        aria-pressed={!activeTheme}
                        onClick={() => updateParam('tema', '')}
                      >
                        {BLOG.allThemes} <span className="blog-filters__count">{posts.length}</span>
                      </button>
                      {availableThemes.map((item) => (
                        <button
                          key={item.slug}
                          type="button"
                          className="blog-filters__chip"
                          aria-pressed={activeTheme === item.slug}
                          onClick={() =>
                            updateParam('tema', activeTheme === item.slug ? '' : item.slug)
                          }
                        >
                          {item.label}{' '}
                          <span className="blog-filters__count">{themeCounts.get(item.slug)}</span>
                        </button>
                      ))}
                    </div>
                  ) : null}

                  <p className="blog-filters__summary" aria-live="polite">
                    {visible.length} {visible.length === 1 ? BLOG.resultsOne : BLOG.resultsMany}
                    {filtersActive ? (
                      <button type="button" className="blog-filters__clear" onClick={clearFilters}>
                        {BLOG.clearFilters}
                      </button>
                    ) : null}
                  </p>
                </div>

                {visible.length > 0 ? (
                  <ul className="blog__grid">
                    {visible.map((post, index) => (
                      <BlogCard
                        key={post.slug}
                        post={post}
                        featured={showFeatured && index === 0}
                      />
                    ))}
                  </ul>
                ) : (
                  <div className="blog-filters__empty">
                    <p>{BLOG.noResultsText}</p>
                    <button type="button" className="btn btn-outline" onClick={clearFilters}>
                      {BLOG.clearFilters}
                    </button>
                  </div>
                )}
              </>
            ) : null}
          </div>
        </section>

        <Cta />
      </main>
      <Footer />
    </>
  );
}
