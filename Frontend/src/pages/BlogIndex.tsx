import { useEffect, useState } from 'react';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import BlogCard from '../components/BlogCard/BlogCard';
import { BLOG } from '../data/siteData';
import { getBlogPosts, type BlogPostSummary } from '../lib/api';
import { useSeo } from '../lib/seo';
import './pages.css';

type LoadState = 'loading' | 'ready' | 'error';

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
              <ul className="blog__grid">
                {posts.map((post, index) => (
                  <BlogCard key={post.slug} post={post} featured={index === 0} />
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
