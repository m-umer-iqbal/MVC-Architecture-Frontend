"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type NavIconName = "home" | "studio" | "playlist" | "heart" | "history" | "users" | "settings";

const navigation = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Creator studio", href: "/studio", icon: "studio" },
  { label: "Playlists", href: "/playlists", icon: "playlist" },
  { label: "Liked videos", href: "/liked", icon: "heart" },
  { label: "Watch history", href: "/history", icon: "history" },
  { label: "Subscriptions", href: "/subscriptions", icon: "users" },
] as const;

function NavIcon({ name }: { name: NavIconName }) {
  const paths: Record<NavIconName, ReactNode> = {
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9M9 20v-6h6v6" />
      </>
    ),
    studio: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 15v-3m5 3V8m5 7v-5" />
      </>
    ),
    playlist: (
      <>
        <path d="M4 6h16M4 12h10M4 18h10" />
        <path d="m17 14 4 2.5-4 2.5v-5Z" />
      </>
    ),
    heart: <path d="M20.8 8.8c0 4.2-8.8 10-8.8 10s-8.8-5.8-8.8-10A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" />,
    history: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.2a4 4 0 0 1 0 7.6" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="m19.4 15 .1.1a1.7 1.7 0 1 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 1 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 1 1-2.4-2.4l.1-.1A1.7 1.7 0 0 0 4.2 12h-.2a1.7 1.7 0 1 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 1 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2v-.2a1.7 1.7 0 1 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 1 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 1 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2 2.9Z" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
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

export default function PortalShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link className="brand" href="/" aria-label="Folio home">
          <span className="brand-mark"><span /></span>
          <span>folio</span>
          <span className="brand-period">.</span>
        </Link>

        <div className="sidebar-label">YOUR SPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              className={`nav-item${isActive(item.href) ? " active" : ""}`}
              href={item.href}
              key={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              <NavIcon name={item.icon} />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-label sidebar-label-spaced">CREATE</div>
        <nav className="side-nav" aria-label="Creator tools">
          <Link className={`nav-item${isActive("/studio/upload") ? " active" : ""}`} href="/studio/upload">
            <span className="nav-plus" aria-hidden="true">+</span>
            <span>Upload a video</span>
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <span className="note-icon"><NavIcon name="studio" /></span>
            <p>Your next idea could be someone&apos;s favorite.</p>
            <Link className="note-signature" href="/studio/upload">Make something <span>↗</span></Link>
          </div>
          <div className="sidebar-profile">
            <div className="guest-avatar">G</div>
            <div>
              <strong>Guest viewer</strong>
              <span>Welcome to Folio</span>
            </div>
            <Link className="profile-settings" href="/settings" aria-label="Account settings">
              <NavIcon name="settings" />
            </Link>
          </div>
        </div>
      </aside>

      <div className="main-panel">
        <header className="topbar">
          <Link className="mobile-brand" href="/" aria-label="Folio home">
            <span className="brand-mark"><span /></span>
            <span>folio<span className="brand-period">.</span></span>
          </Link>
          <form className="search-field" action="/" method="get" role="search">
            <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 4.2 4.2" />
            </svg>
            <input name="q" type="search" placeholder="Search videos, creators, and more" aria-label="Search videos and creators" />
          </form>
          <div className="topbar-actions">
            <span className="topbar-greeting">Make room for a good story.</span>
            <Link className="topbar-cta" href="/studio/upload">
              <span>Upload video</span>
              <span aria-hidden="true">+</span>
            </Link>
          </div>
        </header>

        <main className="page-content app-route-content">{children}</main>
      </div>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        <Link className={isActive("/") ? "mobile-nav-active" : ""} href="/">
          <NavIcon name="home" />
          <span>Home</span>
        </Link>
        <Link className={isActive("/studio") ? "mobile-nav-active" : ""} href="/studio">
          <NavIcon name="studio" />
          <span>Studio</span>
        </Link>
        <Link className={isActive("/playlists") ? "mobile-nav-active" : ""} href="/playlists">
          <NavIcon name="playlist" />
          <span>Library</span>
        </Link>
      </nav>
    </div>
  );
}
