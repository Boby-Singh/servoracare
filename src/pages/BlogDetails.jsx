
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  BookOpen,
  RefreshCw,
  Tag,
} from "lucide-react";

const SITE_URL = "https://www.servoracare.in";

const API_BASE = (
  import.meta.env.VITE_API_URL ||
  "https://servoracare-backend.onrender.com/api"
).replace(/\/+$/, "");

const BLOG_API = API_BASE.endsWith("/api")
  ? `${API_BASE}/blog`
  : `${API_BASE}/api/blog`;

function getDate(post) {
  const value = post?.publishedAt || post?.date;

  if (!value) return null;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return null;

  return date;
}

function formatDate(date) {
  if (!date) return "";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getImage(post) {
  return post?.coverImage || post?.image || "";
}

function getPlainText(content) {
  if (!content) return "";

  return String(content)
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function getReadTime(post) {
  if (post?.readTime) return post.readTime;

  const content = getPlainText(post?.content || post?.excerpt || "");
  const wordCount = content
    .split(/\s+/)
    .filter(Boolean).length;

  return `${Math.max(1, Math.ceil(wordCount / 200))} min read`;
}

function LoadingState() {
  return (
    <div className="py-24 text-center" role="status" aria-live="polite">
      <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-700" />

      <p className="text-gray-600">
        Loading article...
      </p>
    </div>
  );
}

function ErrorState({ error, onRetry }) {
  return (
    <section className="py-20 text-center" role="alert">
      <BookOpen
        size={46}
        className="mx-auto text-gray-400"
        aria-hidden="true"
      />

      <h1 className="mt-5 text-2xl font-bold text-gray-900">
        Article unavailable
      </h1>

      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-600">
        {error}
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
        >
          <RefreshCw size={16} />
          Try again
        </button>

        <Link
          to="/blog"
          className="inline-flex items-center rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          Browse articles
        </Link>
      </div>
    </section>
  );
}

/*
  Supports plain-text article content with line breaks.
  HTML content is handled separately below.
*/
function ArticleContent({ content }) {
  if (!content) {
    return (
      <p className="text-gray-600">
        Article content is currently unavailable.
      </p>
    );
  }

  const isHtml = /<\/?[a-z][\s\S]*>/i.test(content);

  if (isHtml) {
    return (
      <div
        className="article-content"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

  return (
    <div className="article-content whitespace-pre-wrap break-words">
      {content}
    </div>
  );
}

export default function BlogDetails() {
  const { slug } = useParams();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchArticle() {
      try {
        setLoading(true);
        setError("");
        setPost(null);

        if (!slug) {
          throw new Error("The requested article URL is invalid.");
        }

        const response = await fetch(
          `${BLOG_API}/${encodeURIComponent(slug)}`,
          {
            method: "GET",
            headers: {
              Accept: "application/json",
            },
            signal: controller.signal,
          }
        );

        if (response.status === 404) {
          throw new Error("This article could not be found.");
        }

        if (response.status === 503) {
          throw new Error(
            "The blog service is temporarily unavailable. Please try again later."
          );
        }

        if (!response.ok) {
          throw new Error(
            `Unable to load this article (Error ${response.status}).`
          );
        }

        const result = await response.json();

        const article =
          result?.post ||
          result?.blog ||
          result?.data ||
          result;

        if (
          !article ||
          typeof article !== "object" ||
          !article.title ||
          !article.slug
        ) {
          throw new Error("Invalid article information received.");
        }

        setPost(article);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(
            err.message || "Unable to load this article."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchArticle();

    return () => controller.abort();
  }, [slug, retryCount]);

  const articleDate = useMemo(
    () => getDate(post),
    [post]
  );

  const title = post?.metaTitle || post?.title || "Blog Article";

  const description =
    post?.metaDescription ||
    post?.excerpt ||
    "Read practical home maintenance tips and guides from ServoraCare.";

  const image = getImage(post);

  const articleUrl = post?.slug
    ? `${SITE_URL}/blog/${post.slug}`
    : `${SITE_URL}/blog`;

  const readTime = post ? getReadTime(post) : "";

  const articleSchema = useMemo(() => {
    if (!post) return null;

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": articleUrl,
      },
      publisher: {
        "@type": "Organization",
        name: "ServoraCare",
        url: SITE_URL,
      },
      author: {
        "@type": "Organization",
        name: post.author || "ServoraCare Editorial Team",
      },
      inLanguage: "en-IN",
    };

    if (image) {
      schema.image = image;
    }

    if (articleDate) {
      schema.datePublished = articleDate.toISOString();
    }

    if (post.updatedAt) {
      const updatedDate = new Date(post.updatedAt);

      if (!Number.isNaN(updatedDate.getTime())) {
        schema.dateModified = updatedDate.toISOString();
      }
    } else if (articleDate) {
      schema.dateModified = articleDate.toISOString();
    }

    if (post.category) {
      schema.articleSection = post.category;
    }

    return schema;
  }, [post, description, articleUrl, image, articleDate]);

  return (
    <>
      <Helmet>
        <title>
          {title} | ServoraCare
        </title>

        <meta
          name="description"
          content={description}
        />

        <meta name="robots" content="index, follow" />

        <meta
          property="og:title"
          content={`${title} | ServoraCare`}
        />

        <meta
          property="og:description"
          content={description}
        />

        <meta
          property="og:type"
          content="article"
        />

        <meta
          property="og:url"
          content={articleUrl}
        />

        {image && (
          <>
            <meta property="og:image" content={image} />
            <meta
              property="og:image:alt"
              content={post?.imageAlt || post?.title || title}
            />
          </>
        )}

        <meta
          name="twitter:card"
          content="summary_large_image"
        />

        <meta
          name="twitter:title"
          content={`${title} | ServoraCare`}
        />

        <meta
          name="twitter:description"
          content={description}
        />

        {image && (
          <meta name="twitter:image" content={image} />
        )}

        <link
          rel="canonical"
          href={articleUrl}
        />

        {articleSchema && (
          <script type="application/ld+json">
            {JSON.stringify(articleSchema)}
          </script>
        )}
      </Helmet>

      <main className="min-h-screen bg-white px-4 py-10 text-gray-900 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">

          {/* BACK LINK */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            Back to all articles
          </Link>

          {/* LOADING */}
          {loading && <LoadingState />}

          {/* ERROR */}
          {!loading && error && (
            <ErrorState
              error={error}
              onRetry={() => setRetryCount((count) => count + 1)}
            />
          )}

          {/* ARTICLE */}
          {!loading && !error && post && (
            <article className="mt-8">

              {/* CATEGORY */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-blue-800">
                  {post.category || "Home Care"}
                </span>
              </div>

              {/* TITLE */}
              <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                {post.title}
              </h1>

              {/* EXCERPT */}
              {post.excerpt && (
                <p className="mt-5 text-lg leading-8 text-gray-600">
                  {post.excerpt}
                </p>
              )}

              {/* ARTICLE META */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-gray-100 pb-6 text-sm text-gray-500">

                {articleDate && (
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={16} aria-hidden="true" />
                    <time dateTime={articleDate.toISOString()}>
                      {formatDate(articleDate)}
                    </time>
                  </span>
                )}

                <span className="inline-flex items-center gap-2">
                  <Clock3 size={16} aria-hidden="true" />
                  {readTime}
                </span>

                {post.author && (
                  <span>
                    By {post.author}
                  </span>
                )}
              </div>

              {/* COVER IMAGE */}
              {image ? (
                <figure className="mt-8">
                  <img
                    src={image}
                    alt={post.imageAlt || post.title}
                    width="1200"
                    height="675"
                    fetchPriority="high"
                    decoding="async"
                    className="aspect-video w-full rounded-2xl bg-gray-100 object-cover"
                  />

                  {post.imageCaption && (
                    <figcaption className="mt-2 text-center text-xs text-gray-500">
                      {post.imageCaption}
                    </figcaption>
                  )}
                </figure>
              ) : (
                <div className="mt-8 flex aspect-video items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
                  <BookOpen size={48} aria-hidden="true" />
                </div>
              )}

              {/* ARTICLE BODY */}
              <div className="article-content mt-9 text-base leading-8 text-gray-700">
                <ArticleContent content={post.content} />
              </div>

              {/* TAGS */}
              {Array.isArray(post.tags) && post.tags.length > 0 && (
                <div className="mt-10 border-t border-gray-100 pt-6">
                  <div className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-800">
                    <Tag size={16} aria-hidden="true" />
                    Article topics
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, index) => (
                      <span
                        key={`${tag}-${index}`}
                        className="rounded-full bg-gray-100 px-3 py-1.5 text-sm text-gray-600"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* AUTHOR / BRAND INFORMATION */}
              <section className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 p-6">
                <h2 className="text-lg font-bold text-gray-900">
                  About ServoraCare
                </h2>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  ServoraCare is an online home-services booking
                  platform serving customers in Gwalior, Madhya
                  Pradesh. Our knowledge centre shares practical
                  information about home maintenance, electrical
                  safety, plumbing, AC care, cleaning and home
                  improvement.
                </p>

                <Link
                  to="/about"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
                >
                  Learn about ServoraCare
                  <ArrowLeft
                    size={15}
                    className="rotate-180"
                    aria-hidden="true"
                  />
                </Link>
              </section>

              {/* MORE ARTICLES */}
              <div className="mt-12 border-t border-gray-200 pt-7">
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-2 font-semibold text-blue-700 transition hover:text-blue-900"
                >
                  <ArrowLeft size={17} aria-hidden="true" />
                  Explore more articles
                </Link>
              </div>
            </article>
          )}
        </div>
      </main>
    </>
  );
}
