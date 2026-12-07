"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

type IconName =
  | "home"
  | "compass"
  | "flame"
  | "bookmark"
  | "clock"
  | "search"
  | "play"
  | "arrow"
  | "chevron"
  | "sparkles"
  | "heart"
  | "close";

type Video = {
  id: number;
  title: string;
  creator: string;
  initials: string;
  avatarClass: string;
  category: string;
  views: number;
  viewsLabel: string;
  daysAgo: number;
  publishedLabel: string;
  duration: string;
  image: string;
  imagePosition?: string;
};

const videos: Video[] = [
  {
    id: 1,
    title: "Finding quiet in the Italian countryside",
    creator: "Maya Chen",
    initials: "MC",
    avatarClass: "avatar-lilac",
    category: "Travel",
    views: 284000,
    viewsLabel: "284K views",
    daysAgo: 1,
    publishedLabel: "1 day ago",
    duration: "18:42",
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=960&q=85",
    imagePosition: "center 55%",
  },
  {
    id: 2,
    title: "A softer kind of morning routine",
    creator: "Nina Alvarez",
    initials: "NA",
    avatarClass: "avatar-peach",
    category: "Lifestyle",
    views: 91300,
    viewsLabel: "91K views",
    daysAgo: 2,
    publishedLabel: "2 days ago",
    duration: "12:08",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=960&q=85",
    imagePosition: "center 42%",
  },
  {
    id: 3,
    title: "Building a tiny app from scratch",
    creator: "Devon Price",
    initials: "DP",
    avatarClass: "avatar-blue",
    category: "Technology",
    views: 147000,
    viewsLabel: "147K views",
    daysAgo: 3,
    publishedLabel: "3 days ago",
    duration: "26:15",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=960&q=85",
    imagePosition: "center 55%",
  },
  {
    id: 4,
    title: "The long way home — a film about the coast",
    creator: "Northbound",
    initials: "N",
    avatarClass: "avatar-green",
    category: "Travel",
    views: 562000,
    viewsLabel: "562K views",
    daysAgo: 4,
    publishedLabel: "4 days ago",
    duration: "32:51",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=960&q=85",
    imagePosition: "center 55%",
  },
  {
    id: 5,
    title: "Making music with the sounds of a city",
    creator: "Theo Rivers",
    initials: "TR",
    avatarClass: "avatar-yellow",
    category: "Music",
    views: 78300,
    viewsLabel: "78K views",
    daysAgo: 5,
    publishedLabel: "5 days ago",
    duration: "09:37",
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=960&q=85",
    imagePosition: "center 48%",
  },
  {
    id: 6,
    title: "What I learned from a year of drawing",
    creator: "Iris Park",
    initials: "IP",
    avatarClass: "avatar-pink",
    category: "Design",
    views: 126000,
    viewsLabel: "126K views",
    daysAgo: 6,
    publishedLabel: "6 days ago",
    duration: "15:24",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=960&q=85",
    imagePosition: "center 55%",
  },
  {
    id: 7,
    title: "A weekend in the mountains, offline",
    creator: "The Sunday Club",
    initials: "SC",
    avatarClass: "avatar-orange",
    category: "Outdoors",
    views: 354000,
    viewsLabel: "354K views",
    daysAgo: 8,
    publishedLabel: "1 week ago",
    duration: "21:03",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=960&q=85",
    imagePosition: "center 58%",
  },
  {
    id: 8,
    title: "The desk setup that helps me focus",
    creator: "Jamie Lee",
    initials: "JL",
    avatarClass: "avatar-teal",
    category: "Technology",
    views: 67200,
    viewsLabel: "67K views",
    daysAgo: 10,
    publishedLabel: "1 week ago",
    duration: "11:46",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=960&q=85",
    imagePosition: "center 55%",
  },
  {
    id: 9,
    title: "Learning to cook without a recipe",
    creator: "Sofia Martin",
    initials: "SM",
    avatarClass: "avatar-pink",
    category: "Lifestyle",
    views: 194000,
    viewsLabel: "194K views",
    daysAgo: 12,
    publishedLabel: "2 weeks ago",
    duration: "16:32",
    image:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=960&q=85",
    imagePosition: "center 52%",
  },
  {
    id: 10,
    title: "Late-night sketches and a little perspective",
    creator: "Kai Nakamura",
    initials: "KN",
    avatarClass: "avatar-blue",
    category: "Design",
    views: 43100,
    viewsLabel: "43K views",
    daysAgo: 14,
    publishedLabel: "2 weeks ago",
    duration: "08:19",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=960&q=85",
    imagePosition: "center 74%",
  },
  {
    id: 11,
    title: "A small guide to seeing more of the night sky",
    creator: "Field Notes",
    initials: "FN",
    avatarClass: "avatar-purple",
    category: "Outdoors",
    views: 218000,
    viewsLabel: "218K views",
    daysAgo: 16,
    publishedLabel: "2 weeks ago",
    duration: "19:56",
    image:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=960&q=85",
    imagePosition: "center 40%",
  },
  {
    id: 12,
    title: "Three records that changed how I listen",
    creator: "Theo Rivers",
    initials: "TR",
    avatarClass: "avatar-yellow",
    category: "Music",
    views: 98700,
    viewsLabel: "98K views",
    daysAgo: 19,
    publishedLabel: "3 weeks ago",
    duration: "14:10",
    image:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=960&q=85",
    imagePosition: "center 50%",
  },
];

const categories = [
  "All",
  "Design",
  "Travel",
  "Technology",
  "Music",
  "Lifestyle",
  "Outdoors",
];
const pageSize = 6;

function Icon({
  name,
  size = 18,
}: {
  name: IconName;
  size?: number;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9M9 20v-6h6v6" />
      </>
    ),
    compass: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m15.8 8.2-2.5 5.1-5.1 2.5 2.5-5.1 5.1-2.5Z" />
      </>
    ),
    flame: (
      <path d="M12 22c4.2 0 7-2.7 7-6.5 0-3.1-1.6-5.2-4.3-7.5.1 2.1-.7 3.2-1.8 3.8C12.8 7.8 11 4.7 8 2c.4 4.3-3 6.7-3 12.6C5 18.6 7.8 22 12 22Z" />
    ),
    bookmark: (
      <path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-4-6 4V4.8Z" />
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    search: (
      <>
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4.2 4.2" />
      </>
    ),
    play: <path d="m9 6 10 6-10 6V6Z" fill="currentColor" stroke="none" />,
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    chevron: <path d="m7 10 5 5 5-5" />,
    sparkles: (
      <>
        <path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" />
        <path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z" />
      </>
    ),
    heart: (
      <path d="M20.8 8.8c0 4.2-8.8 10-8.8 10s-8.8-5.8-8.8-10A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" />
    ),
    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function VideoCard({
  video,
  saved,
  liked,
  onToggleSaved,
  onToggleLiked,
}: {
  video: Video;
  saved: boolean;
  liked: boolean;
  onToggleSaved: (id: number) => void;
  onToggleLiked: (id: number) => void;
}) {
  return (
    <article className="video-card">
      <div
        className="video-thumbnail"
        role="img"
        aria-label={`${video.category} video thumbnail`}
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(10, 11, 16, 0.02) 35%, rgba(10, 11, 16, 0.56) 100%), url("${video.image}")`,
          backgroundPosition: video.imagePosition ?? "center",
        }}
      >
        <span className="video-category">{video.category}</span>
        <span className="video-duration">{video.duration}</span>
        <button
          className={`save-button${saved ? " is-saved" : ""}`}
          type="button"
          aria-label={saved ? `Remove ${video.title} from saved` : `Save ${video.title}`}
          aria-pressed={saved}
          onClick={() => onToggleSaved(video.id)}
        >
          <Icon name="bookmark" size={16} />
        </button>
      </div>
      <div className="video-card-details">
        <div className={`creator-avatar ${video.avatarClass}`} aria-hidden="true">
          {video.initials}
        </div>
        <div className="video-copy">
          <h3>{video.title}</h3>
          <p className="creator-name">{video.creator}</p>
          <p className="video-meta">
            {video.viewsLabel} <span aria-hidden="true">·</span> {video.publishedLabel}
          </p>
        </div>
        <button
          className={`like-button${liked ? " is-liked" : ""}`}
          type="button"
          aria-label={liked ? `Unlike ${video.title}` : `Like ${video.title}`}
          aria-pressed={liked}
          onClick={() => onToggleLiked(video.id)}
        >
          <Icon name="heart" size={17} />
        </button>
      </div>
    </article>
  );
}

export default function Home() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("recommended");
  const [activeNav, setActiveNav] = useState("home");
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [likedIds, setLikedIds] = useState<number[]>([]);
  const [savedOnly, setSavedOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredVideos = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const results = videos.filter((video) => {
      const matchesCategory = category === "All" || video.category === category;
      const matchesSaved = !savedOnly || savedIds.includes(video.id);
      const matchesSearch =
        !normalizedQuery ||
        `${video.title} ${video.creator} ${video.category}`
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesCategory && matchesSaved && matchesSearch;
    });

    if (sortBy === "most-viewed") {
      return results.sort((a, b) => b.views - a.views);
    }

    if (sortBy === "newest") {
      return results.sort((a, b) => a.daysAgo - b.daysAgo);
    }

    return results;
  }, [category, query, savedIds, savedOnly, sortBy]);

  const pageCount = Math.max(1, Math.ceil(filteredVideos.length / pageSize));
  const visibleVideos = filteredVideos.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  function toggleSaved(id: number) {
    setCurrentPage(1);
    setSavedIds((current) =>
      current.includes(id)
        ? current.filter((savedId) => savedId !== id)
        : [...current, id],
    );
  }

  function toggleLiked(id: number) {
    setLikedIds((current) =>
      current.includes(id)
        ? current.filter((likedId) => likedId !== id)
        : [...current, id],
    );
  }

  function selectNavigation(item: string) {
    setCurrentPage(1);
    setActiveNav(item);
    setCategory("All");

    if (item === "trending") {
      setSavedOnly(false);
      setSortBy("most-viewed");
    } else if (item === "newest") {
      setSavedOnly(false);
      setSortBy("newest");
    } else if (item === "saved") {
      setSavedOnly(true);
    } else {
      setSavedOnly(false);
      setSortBy("recommended");
    }

    document.getElementById("videos")?.scrollIntoView({ behavior: "smooth" });
  }

  function clearFilters() {
    setCurrentPage(1);
    setQuery("");
    setCategory("All");
    setSavedOnly(false);
    setSortBy("recommended");
    setActiveNav("home");
  }

  return (
    <div className="app-shell" id="top">
      <aside className="sidebar">
        <a className="brand" href="#top" aria-label="Folio home">
          <span className="brand-mark">
            <span />
          </span>
          <span>folio</span>
          <span className="brand-period">.</span>
        </a>

        <div className="sidebar-label">YOUR SPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <button
            className={`nav-item${activeNav === "home" ? " active" : ""}`}
            type="button"
            onClick={() => selectNavigation("home")}
          >
            <Icon name="home" />
            <span>Home</span>
          </button>
          <button
            className={`nav-item${activeNav === "trending" ? " active" : ""}`}
            type="button"
            onClick={() => selectNavigation("trending")}
          >
            <Icon name="flame" />
            <span>Trending</span>
            <span className="nav-indicator" />
          </button>
          <button
            className={`nav-item${activeNav === "newest" ? " active" : ""}`}
            type="button"
            onClick={() => selectNavigation("newest")}
          >
            <Icon name="clock" />
            <span>Recently added</span>
          </button>
        </nav>

        <div className="sidebar-label sidebar-label-spaced">YOUR COLLECTION</div>
        <nav className="side-nav" aria-label="Your collection">
          <button
            className={`nav-item${activeNav === "saved" ? " active" : ""}`}
            type="button"
            onClick={() => selectNavigation("saved")}
          >
            <Icon name="bookmark" />
            <span>Saved videos</span>
            {savedIds.length > 0 && <span className="saved-count">{savedIds.length}</span>}
          </button>
        </nav>

        <div className="sidebar-label sidebar-label-spaced">FOLIO</div>
        <nav className="side-nav" aria-label="Folio pages">
          <Link className="nav-item" href="/studio"><Icon name="sparkles" /><span>Creator studio</span></Link>
          <Link className="nav-item" href="/playlists"><Icon name="bookmark" /><span>Playlists</span></Link>
          <Link className="nav-item" href="/liked"><Icon name="heart" /><span>Liked videos</span></Link>
          <Link className="nav-item" href="/history"><Icon name="clock" /><span>Watch history</span></Link>
          <Link className="nav-item" href="/subscriptions"><Icon name="compass" /><span>Subscriptions</span></Link>
          <Link className="nav-item" href="/settings"><Icon name="sparkles" /><span>Settings</span></Link>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <span className="note-icon">
              <Icon name="sparkles" size={17} />
            </span>
            <p>Good stories make the internet feel a little smaller.</p>
            <span className="note-signature">Keep exploring <span>↗</span></span>
          </div>
          <div className="sidebar-profile">
            <div className="guest-avatar">G</div>
            <div>
              <strong>Guest viewer</strong>
              <span>Your next favorite is here</span>
            </div>
            <span className="online-dot" aria-label="Online" />
          </div>
        </div>
      </aside>

      <div className="main-panel">
        <header className="topbar">
          <div className="mobile-brand">
            <span className="brand-mark">
              <span />
            </span>
            <span>folio<span className="brand-period">.</span></span>
          </div>
          <label className="search-field">
            <Icon name="search" size={19} />
            <input
              type="search"
              placeholder="Search videos, creators, and more"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setCurrentPage(1);
              }}
              aria-label="Search videos and creators"
            />
            {query && (
              <button
                className="clear-search"
                type="button"
                onClick={() => {
                  setQuery("");
                  setCurrentPage(1);
                }}
                aria-label="Clear search"
              >
                <Icon name="close" size={15} />
              </button>
            )}
          </label>
          <div className="topbar-actions">
            <span className="topbar-greeting">A little inspiration, daily.</span>
            <Link className="topbar-register" href="/register">Join Folio</Link>
            <Link className="topbar-cta" href="/login"><span>Sign in</span><Icon name="arrow" size={16} /></Link>
          </div>
        </header>

        <main className="page-content">
          <section className="welcome-row" aria-labelledby="welcome-title">
            <div>
              <div className="eyebrow"><span className="eyebrow-dot" /> A GOOD PLACE TO GET LOST</div>
              <h1 id="welcome-title">Find your next<br /><span>favorite thing.</span></h1>
              <p className="welcome-copy">
                Thoughtful videos, curious creators, and ideas worth staying for.
              </p>
            </div>
            <div className="welcome-aside">
              <div className="viewer-stack" aria-hidden="true">
                <span className="stack-avatar stack-one">M</span>
                <span className="stack-avatar stack-two">J</span>
                <span className="stack-avatar stack-three">A</span>
                <span className="stack-more">+</span>
              </div>
              <p><strong>A small corner of the internet</strong><br />made for the curious.</p>
            </div>
          </section>

          <section className="featured-card" aria-label="Featured video">
            <div className="featured-art" />
            <div className="featured-grain" />
            <div className="featured-content">
              <div className="featured-kicker"><span /> THIS WEEK&apos;S SPOTLIGHT</div>
              <p className="featured-overline">A film by Maya Chen</p>
              <h2>Somewhere<br />between here<br />and home.</h2>
              <p className="featured-description">
                A slow journey through little villages, long lunches, and the joy of taking the scenic route.
              </p>
              <div className="featured-actions">
                <a className="featured-button" href="#videos">
                  <span className="featured-play"><Icon name="play" size={14} /></span>
                  Explore the film
                  <Icon name="arrow" size={16} />
                </a>
                <span className="featured-duration">18 MIN <span>·</span> TRAVEL</span>
              </div>
            </div>
            <div className="featured-side-note">
              <span className="featured-line" />
              <span>01 / 04</span>
            </div>
            <div className="featured-stamp">
              <span>FOLIO</span>
              <span>SELECTS</span>
              <span className="stamp-star">✳</span>
            </div>
          </section>

          <section className="video-section" id="videos" aria-labelledby="videos-heading">
            <div className="section-heading">
              <div>
                <div className="section-eyebrow">THE GOOD STUFF</div>
                <h2 id="videos-heading">
                  {savedOnly ? "Your saved videos" : activeNav === "trending" ? "Worth the buzz" : activeNav === "newest" ? "Freshly uploaded" : "Made for your mood"}
                </h2>
              </div>
              <label className="sort-control">
                <span>Sort by</span>
                <select
                  value={sortBy}
                  onChange={(event) => {
                    setCurrentPage(1);
                    setSortBy(event.target.value);
                    setActiveNav("home");
                  }}
                  aria-label="Sort videos"
                >
                  <option value="recommended">For you</option>
                  <option value="most-viewed">Most viewed</option>
                  <option value="newest">Newest</option>
                </select>
                <Icon name="chevron" size={15} />
              </label>
            </div>

            <div className="category-row" aria-label="Filter by category">
              {categories.map((item) => (
                <button
                  className={`category-chip${category === item ? " selected" : ""}`}
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => {
                    setCurrentPage(1);
                    setCategory(item);
                    setSavedOnly(false);
                    setActiveNav("home");
                  }}
                >
                  {item === "All" && <Icon name="sparkles" size={14} />}
                  {item}
                </button>
              ))}
            </div>

            {visibleVideos.length > 0 ? (
              <div className="video-grid">
                {visibleVideos.map((video) => (
                  <VideoCard
                    key={video.id}
                    video={video}
                    saved={savedIds.includes(video.id)}
                    liked={likedIds.includes(video.id)}
                    onToggleSaved={toggleSaved}
                    onToggleLiked={toggleLiked}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <span className="empty-icon"><Icon name={savedOnly ? "bookmark" : "search"} size={22} /></span>
                <h3>{savedOnly ? "Nothing saved just yet" : "No videos found"}</h3>
                <p>{savedOnly ? "Tap the bookmark on a video and it will be waiting here." : "Try another search or choose a different category."}</p>
                <button className="text-button" type="button" onClick={clearFilters}>
                  Clear filters <Icon name="arrow" size={15} />
                </button>
              </div>
            )}

            {filteredVideos.length > pageSize && (
              <div className="pagination">
                <span className="pagination-label">
                  Showing <strong>{(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, filteredVideos.length)}</strong> of <strong>{filteredVideos.length}</strong>
                </span>
                <div className="pagination-actions">
                  <button
                    type="button"
                    className="page-button"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                    aria-label="Previous page"
                  >
                    <span className="previous-arrow">←</span>
                  </button>
                  {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
                    <button
                      type="button"
                      key={page}
                      className={`page-button page-number${page === currentPage ? " current" : ""}`}
                      aria-label={`Page ${page}`}
                      aria-current={page === currentPage ? "page" : undefined}
                      onClick={() => setCurrentPage(page)}
                    >
                      {String(page).padStart(2, "0")}
                    </button>
                  ))}
                  <button
                    type="button"
                    className="page-button"
                    disabled={currentPage === pageCount}
                    onClick={() => setCurrentPage((page) => Math.min(pageCount, page + 1))}
                    aria-label="Next page"
                  >
                    <span>→</span>
                  </button>
                </div>
              </div>
            )}
          </section>

          <footer className="page-footer">
            <span>Stay curious. The rest will follow.</span>
            <span>© 2026 FOLIO <span className="footer-dot">·</span> A SMALL CORNER OF THE INTERNET</span>
          </footer>
        </main>
      </div>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        <button
          className={activeNav === "home" ? "mobile-nav-active" : ""}
          type="button"
          onClick={() => selectNavigation("home")}
        >
          <Icon name="home" size={19} />
          <span>Home</span>
        </button>
        <button
          className={activeNav === "trending" ? "mobile-nav-active" : ""}
          type="button"
          onClick={() => selectNavigation("trending")}
        >
          <Icon name="flame" size={19} />
          <span>Trending</span>
        </button>
        <button
          className={activeNav === "saved" ? "mobile-nav-active" : ""}
          type="button"
          onClick={() => selectNavigation("saved")}
        >
          <Icon name="bookmark" size={19} />
          <span>Saved</span>
        </button>
      </nav>
    </div>
  );
}
