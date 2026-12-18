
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
  Heart,
  MessageCircle,
  Send,
  Eye,
  User,
  LogIn,
} from "lucide-react";

const SITE_URL = "https://www.servoracare.in";

const API_BASE = (
  import.meta.env.VITE_API_URL ||
  "https://servoracare-backend.onrender.com/api"
).replace(/\/+$/, "");

const BLOG_API = API_BASE.endsWith("/api")
  ? `${API_BASE}/blog`
  : `${API_BASE}/api/blog`;

function getToken() {
  return localStorage.getItem("token") || "";
}

function getDate(post) {
  const value = post?.publishedAt || post?.date;

  if (!value) return null;

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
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

  const content = getPlainText(
    post?.content || post?.excerpt || ""
  );

  const wordCount = content.split(/\s+/).filter(Boolean).length;

  return `${Math.max(1, Math.ceil(wordCount / 200))} min read`;
}

function LoadingState() {
  return (
    <div className="py-24 text-center" role="status">
      <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-700" />
      <p className="text-gray-600">Loading article...</p>
    </div>
  );
}

function ErrorState({ error, onRetry }) {
  return (
    <section className="py-20 text-center" role="alert">
      <BookOpen
        size={46}
        className="mx-auto text-gray-400"
      />

      <h1 className="mt-5 text-2xl font-bold text-gray-900">
        Article unavailable
      </h1>

      <p className="mx-auto mt-3 max-w-md text-sm text-gray-600">
        {error}
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
        >
          <RefreshCw size={16} />
          Try again
        </button>

        <Link
          to="/blog"
          className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700"
        >
          Browse articles
        </Link>
      </div>
    </section>
  );
}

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

  // LIKE STATES
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(0);
  const [likeLoading, setLikeLoading] = useState(false);

  // COMMENT STATES
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [commentsLoading, setCommentsLoading] = useState(true);
  const [commentLoading, setCommentLoading] = useState(false);
  const [commentMessage, setCommentMessage] = useState("");
  const [commentError, setCommentError] = useState("");

  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(getToken())
  );

  // ==========================================
  // FETCH ARTICLE
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    async function fetchArticle() {
      try {
        setLoading(true);
        setError("");
        setPost(null);

        if (!slug) {
          throw new Error("Invalid article URL.");
        }

        const response = await fetch(
          `${BLOG_API}/${encodeURIComponent(slug)}`,
          {
            headers: {
              Accept: "application/json",
            },
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error("This article could not be found.");
          }

          throw new Error(
            `Unable to load article (Error ${response.status}).`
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
        setLikes(Number(article.likes) || 0);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Unable to load article.");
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

  // ==========================================
  // CHECK LOGIN AND LIKE STATUS
  // ==========================================

  useEffect(() => {
    const token = getToken();

    setIsLoggedIn(Boolean(token));
    setLiked(false);

    if (!token || !post) return;

    const controller = new AbortController();

    async function checkLikeStatus() {
      try {
        const response = await fetch(
          `${BLOG_API}/${encodeURIComponent(slug)}/like/status`,
          {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
          }
        );

        if (!response.ok) return;

        const result = await response.json();

        if (result.success) {
          setLiked(Boolean(result.liked));
          setLikes(Number(result.likes) || 0);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Like status error:", err);
        }
      }
    }

    checkLikeStatus();

    return () => controller.abort();
  }, [slug, post]);

  // ==========================================
  // LOAD APPROVED COMMENTS
  // ==========================================

  useEffect(() => {
    if (!post) return;

    const controller = new AbortController();

    async function fetchComments() {
      try {
        setCommentsLoading(true);

        const response = await fetch(
          `${BLOG_API}/${encodeURIComponent(slug)}/comments`,
          {
            headers: {
              Accept: "application/json",
            },
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load comments.");
        }

        const result = await response.json();

        setComments(
          Array.isArray(result.comments) ? result.comments : []
        );
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Comments error:", err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setCommentsLoading(false);
        }
      }
    }

    fetchComments();

    return () => controller.abort();
  }, [slug, post]);

  // ==========================================
  // LIKE / UNLIKE
  // ==========================================

  const handleLike = async () => {
    const token = getToken();

    if (!token) {
      setCommentError("Please log in to like this article.");
      return;
    }

    if (likeLoading) return;

    setLikeLoading(true);
    setCommentError("");

    try {
      const response = await fetch(
        `${BLOG_API}/${encodeURIComponent(slug)}/like`,
        {
          method: liked ? "DELETE" : "POST",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to update like."
        );
      }

      setLiked(Boolean(result.liked));
      setLikes(Number(result.likes) || 0);
    } catch (err) {
      setCommentError(err.message || "Unable to like article.");
    } finally {
      setLikeLoading(false);
    }
  };

  // ==========================================
  // SUBMIT COMMENT
  // ==========================================

  const handleCommentSubmit = async (event) => {
    event.preventDefault();

    const token = getToken();

    if (!token) {
      setCommentError("Please log in to submit a comment.");
      return;
    }

    const content = commentText.trim();

    if (!content) {
      setCommentError("Please write a comment first.");
      return;
    }

    if (content.length > 2000) {
      setCommentError("Comment cannot exceed 2000 characters.");
      return;
    }

    if (commentLoading) return;

    setCommentLoading(true);
    setCommentError("");
    setCommentMessage("");

    try {
      const response = await fetch(
        `${BLOG_API}/${encodeURIComponent(slug)}/comments`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ content }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to submit comment."
        );
      }

      setCommentText("");

      setCommentMessage(
        result.message ||
        "Your comment was submitted and is awaiting approval."
      );
    } catch (err) {
      setCommentError(err.message || "Unable to submit comment.");
    } finally {
      setCommentLoading(false);
    }
  };

  // ==========================================
  // SEO DATA
  // ==========================================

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

    if (image) schema.image = image;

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

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <>
      <Helmet>
        <title>{title} | ServoraCare</title>

        <meta name="description" content={description} />
        <meta name="robots" content="index, follow" />

        <link rel="canonical" href={articleUrl} />

        <meta property="og:title" content={`${title} | ServoraCare`} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={articleUrl} />

        {image && (
          <>
            <meta property="og:image" content={image} />
            <meta
              property="og:image:alt"
              content={post?.imageAlt || post?.title || title}
            />
          </>
        )}

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${title} | ServoraCare`} />
        <meta name="twitter:description" content={description} />

        {image && (
          <meta name="twitter:image" content={image} />
        )}

        {articleSchema && (
          <script type="application/ld+json">
            {JSON.stringify(articleSchema)}
          </script>
        )}
      </Helmet>

      <main className="min-h-screen bg-white px-4 py-10 text-gray-900 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">

          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            <ArrowLeft size={17} />
            Back to all articles
          </Link>

          {loading && <LoadingState />}

          {!loading && error && (
            <ErrorState
              error={error}
              onRetry={() => setRetryCount(count => count + 1)}
            />
          )}

          {!loading && !error && post && (
            <article className="mt-8">

              {/* CATEGORY */}
              <span className="inline-block rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase text-blue-800">
                {post.category || "Home Care"}
              </span>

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

              {/* META */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-gray-100 pb-6 text-sm text-gray-500">

                {articleDate && (
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={16} />
                    <time dateTime={articleDate.toISOString()}>
                      {formatDate(articleDate)}
                    </time>
                  </span>
                )}

                <span className="inline-flex items-center gap-2">
                  <Clock3 size={16} />
                  {readTime}
                </span>

                <span className="inline-flex items-center gap-2">
                  <Eye size={16} />
                  {Number(post.views) || 0} views
                </span>

                {post.author && <span>By {post.author}</span>}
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
                  <BookOpen size={48} />
                </div>
              )}

              {/* ARTICLE CONTENT */}
              <div className="article-content mt-9 text-base leading-8 text-gray-700">
                <ArticleContent content={post.content} />
              </div>

              {/* LIKE AND COMMENT COUNTS */}
              <section className="mt-10 border-y border-gray-200 py-6">
                <div className="flex flex-wrap items-center justify-between gap-4">

                  <div className="flex items-center gap-5 text-sm text-gray-600">
                    <span className="inline-flex items-center gap-2">
                      <Heart size={17} className="text-red-500" />
                      {likes} likes
                    </span>

                    <span className="inline-flex items-center gap-2">
                      <MessageCircle size={17} />
                      {comments.length} comments
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleLike}
                    disabled={likeLoading}
                    aria-pressed={liked}
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${
                      liked
                        ? "bg-red-50 text-red-600 hover:bg-red-100"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <Heart
                      size={19}
                      fill={liked ? "currentColor" : "none"}
                    />

                    {likeLoading
                      ? "Please wait..."
                      : liked
                        ? "Unlike"
                        : "Like article"}
                  </button>
                </div>

                {!isLoggedIn && (
                  <p className="mt-4 text-sm text-gray-500">
                    <Link
                      to="/login"
                      className="font-semibold text-blue-700 hover:underline"
                    >
                      Log in
                    </Link>
                    {" "}to like and comment on this article.
                  </p>
                )}
              </section>

              {/* COMMENT SECTION */}
              <section className="mt-12" aria-labelledby="comments-heading">

                <div className="flex items-center gap-3">
                  <MessageCircle
                    size={24}
                    className="text-blue-700"
                  />

                  <h2
                    id="comments-heading"
                    className="text-2xl font-bold"
                  >
                    Comments ({comments.length})
                  </h2>
                </div>

                {/* COMMENT FORM */}
                <div className="mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-5 sm:p-6">

                  <h3 className="font-bold text-gray-900">
                    Leave a comment
                  </h3>

                  {isLoggedIn ? (
                    <form
                      onSubmit={handleCommentSubmit}
                      className="mt-4"
                    >
                      <label
                        htmlFor="blog-comment"
                        className="mb-2 block text-sm font-medium text-gray-700"
                      >
                        Your comment
                      </label>

                      <textarea
                        id="blog-comment"
                        value={commentText}
                        onChange={(event) => {
                          setCommentText(event.target.value);
                          setCommentError("");
                          setCommentMessage("");
                        }}
                        maxLength={2000}
                        rows={4}
                        placeholder="Share your thoughts..."
                        className="w-full resize-y rounded-xl border border-gray-300 bg-white p-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />

                      <div className="mt-2 flex items-center justify-between gap-3">
                        <span className="text-xs text-gray-500">
                          {commentText.length}/2000 characters
                        </span>

                        <button
                          type="submit"
                          disabled={commentLoading}
                          className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
                        >
                          <Send size={16} />

                          {commentLoading
                            ? "Submitting..."
                            : "Submit comment"}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="mt-4">
                      <p className="text-sm leading-6 text-gray-600">
                        Please log in to share your thoughts on this article.
                      </p>

                      <Link
                        to="/login"
                        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
                      >
                        <LogIn size={16} />
                        Login to comment
                      </Link>
                    </div>
                  )}

                  {commentError && (
                    <p
                      role="alert"
                      className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
                    >
                      {commentError}
                    </p>
                  )}

                  {commentMessage && (
                    <p
                      role="status"
                      className="mt-4 rounded-lg bg-green-50 p-3 text-sm leading-6 text-green-700"
                    >
                      {commentMessage}
                    </p>
                  )}
                </div>

                {/* APPROVED COMMENTS */}
                <div className="mt-8">

                  {commentsLoading ? (
                    <p className="py-6 text-sm text-gray-500">
                      Loading comments...
                    </p>
                  ) : comments.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-gray-300 px-5 py-10 text-center">
                      <MessageCircle
                        size={30}
                        className="mx-auto text-gray-400"
                      />

                      <p className="mt-3 font-semibold text-gray-700">
                        No approved comments yet
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        Be the first to share your thoughts.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {comments.map((comment) => (
                        <article
                          key={comment._id || comment.id}
                          className="rounded-xl border border-gray-200 p-5"
                        >
                          <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                              <User size={19} />
                            </div>

                            <div>
                              <p className="text-sm font-bold text-gray-900">
                                {comment.authorName || "Reader"}
                              </p>

                              <time className="text-xs text-gray-500">
                                {comment.createdAt
                                  ? new Date(
                                      comment.createdAt
                                    ).toLocaleDateString("en-IN", {
                                      day: "numeric",
                                      month: "long",
                                      year: "numeric",
                                    })
                                  : ""}
                              </time>
                            </div>
                          </div>

                          <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-gray-700">
                            {comment.content}
                          </p>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              </section>

              {/* TAGS */}
              {Array.isArray(post.tags) && post.tags.length > 0 && (
                <div className="mt-10 border-t border-gray-100 pt-6">
                  <div className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-800">
                    <Tag size={16} />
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

              {/* ABOUT SERVORACARE */}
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
                  <ArrowLeft size={15} className="rotate-180" />
                </Link>
              </section>

              {/* MORE ARTICLES */}
              <div className="mt-12 border-t border-gray-200 pt-7">
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-900"
                >
                  <ArrowLeft size={17} />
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
