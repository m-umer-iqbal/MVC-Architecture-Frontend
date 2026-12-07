"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import PortalShell from "./portal-shell";

type VideoItem = {
  id: string;
  title: string;
  creator: string;
  category: string;
  duration: string;
  views: string;
  when: string;
  image: string;
  initials: string;
};

const sampleVideos: VideoItem[] = [
  {
    id: "1",
    title: "Finding quiet in the Italian countryside",
    creator: "Maya Chen",
    category: "Travel",
    duration: "18:42",
    views: "284K",
    when: "1 day ago",
    image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=960&q=85",
    initials: "MC",
  },
  {
    id: "2",
    title: "A softer kind of morning routine",
    creator: "Nina Alvarez",
    category: "Lifestyle",
    duration: "12:08",
    views: "91K",
    when: "2 days ago",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=960&q=85",
    initials: "NA",
  },
  {
    id: "3",
    title: "Building a tiny app from scratch",
    creator: "Devon Price",
    category: "Technology",
    duration: "26:15",
    views: "147K",
    when: "3 days ago",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=960&q=85",
    initials: "DP",
  },
  {
    id: "4",
    title: "The long way home — a film about the coast",
    creator: "Northbound",
    category: "Travel",
    duration: "32:51",
    views: "562K",
    when: "4 days ago",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=960&q=85",
    initials: "N",
  },
  {
    id: "5",
    title: "Making music with the sounds of a city",
    creator: "Theo Rivers",
    category: "Music",
    duration: "09:37",
    views: "78K",
    when: "5 days ago",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=960&q=85",
    initials: "TR",
  },
  {
    id: "6",
    title: "What I learned from a year of drawing",
    creator: "Iris Park",
    category: "Design",
    duration: "15:24",
    views: "126K",
    when: "6 days ago",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=960&q=85",
    initials: "IP",
  },
];

const sampleChannels = [
  { name: "Maya Chen", username: "mayachen", initials: "MC", category: "Slow travel & film", subscribers: "84.2K", className: "channel-avatar-lilac" },
  { name: "Devon Price", username: "devonbuilds", initials: "DP", category: "Making things on the internet", subscribers: "32.8K", className: "channel-avatar-blue" },
  { name: "Iris Park", username: "irisdraws", initials: "IP", category: "Art, process & everyday life", subscribers: "18.6K", className: "channel-avatar-ice" },
];

function PageIntro({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <header className="screen-intro">
      <div>
        <p className="screen-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {description && <p className="screen-description">{description}</p>}
      </div>
      {action && <div className="screen-intro-action">{action}</div>}
    </header>
  );
}

function ScreenIcon({ name }: { name: "play" | "arrow" | "sparkles" | "upload" | "plus" | "check" | "lock" }) {
  const paths = {
    play: <path d="m9 6 10 6-10 6V6Z" fill="currentColor" stroke="none" />,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    sparkles: <><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" /><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z" /></>,
    upload: <><path d="M12 16V4" /><path d="m7 9 5-5 5 5M4 20h16" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  };

  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

function ButtonLink({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return (
    <Link className={`screen-button${secondary ? " screen-button-secondary" : ""}`} href={href}>
      {children}
    </Link>
  );
}

function Thumbnail({ video, large = false }: { video: VideoItem; large?: boolean }) {
  return (
    <div
      className={`screen-thumbnail${large ? " screen-thumbnail-large" : ""}`}
      role="img"
      aria-label={`${video.category} video thumbnail`}
      style={{
        backgroundImage: `linear-gradient(180deg, transparent 35%, color-mix(in srgb, var(--palette-deep) 84%, transparent)), url("${video.image}")`,
      }}
    >
      <span className="screen-thumbnail-tag">{video.category}</span>
      <span className="screen-thumbnail-duration">{video.duration}</span>
      {large && <span className="screen-play"><ScreenIcon name="play" /></span>}
    </div>
  );
}

function VideoTile({ video }: { video: VideoItem }) {
  return (
    <article className="screen-video-tile">
      <Link href={`/watch/${video.id}`} aria-label={`Watch ${video.title}`}>
        <Thumbnail video={video} />
      </Link>
      <div className="screen-video-info">
        <span className="screen-avatar">{video.initials}</span>
        <div className="screen-video-copy">
          <Link href={`/watch/${video.id}`} className="screen-video-title">{video.title}</Link>
          <p>{video.creator}</p>
          <p>{video.views} views <span>·</span> {video.when}</p>
        </div>
      </div>
    </article>
  );
}

function PreviewNotice({ children }: { children: ReactNode }) {
  return <p className="screen-notice" role="status">{children}</p>;
}

export function AuthScreen({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("The screen is ready. Authentication will be connected to the API next.");
  }

  return (
    <main className="auth-page">
      <section className="auth-art">
        <Link className="brand auth-brand" href="/">
          <span className="brand-mark"><span /></span>
          <span>folio</span><span className="brand-period">.</span>
        </Link>
        <div className="auth-art-copy">
          <p className="screen-eyebrow">A GOOD PLACE TO GET LOST</p>
          <h1>Make time<br />for the things<br /><span>that move you.</span></h1>
          <p>Thoughtful videos. Curious people. A feed that feels a little more like you.</p>
        </div>
        <span className="auth-art-caption">FOLIO — YOUR NEXT FAVORITE THING</span>
      </section>
      <section className="auth-panel">
        <Link className="auth-back" href="/">← <span>Back to Folio</span></Link>
        <div className="auth-form-wrap">
          <span className="auth-kicker">{isRegister ? "YOUR STORY STARTS HERE" : "GOOD TO SEE YOU AGAIN"}</span>
          <h2>{isRegister ? "Create your account" : "Welcome back"}</h2>
          <p className="auth-subtitle">
            {isRegister ? "Join a community made for the curious." : "Pick up right where your curiosity left off."}
          </p>
          <form className="screen-form auth-form" onSubmit={handleSubmit}>
            {isRegister && (
              <>
                <label className="screen-field">
                  <span>Your name</span>
                  <input name="fullname" type="text" placeholder="Alex Morgan" autoComplete="name" required />
                </label>
                <label className="screen-field">
                  <span>Username</span>
                  <input name="username" type="text" placeholder="alexmorgan" autoComplete="username" required />
                </label>
              </>
            )}
            <label className="screen-field">
              <span>{isRegister ? "Email address" : "Email or username"}</span>
              <input name={isRegister ? "email" : "username"} type={isRegister ? "email" : "text"} placeholder={isRegister ? "you@example.com" : "you@example.com"} autoComplete={isRegister ? "email" : "username"} required />
            </label>
            <label className="screen-field">
              <span>Password</span>
              <input name="password" type="password" placeholder={isRegister ? "At least 8 characters" : "Enter your password"} autoComplete={isRegister ? "new-password" : "current-password"} minLength={isRegister ? 8 : undefined} required />
            </label>
            {isRegister && (
              <label className="screen-field">
                <span>Profile image <small>Required</small></span>
                <input className="screen-file-input" name="avatar" type="file" accept="image/jpeg,image/png,image/webp" required />
              </label>
            )}
            {!isRegister && (
              <div className="auth-options">
                <label><input type="checkbox" name="remember" /> <span>Remember me</span></label>
                <span className="auth-help">Forgot password?</span>
              </div>
            )}
            <button className="screen-button auth-submit" type="submit">
              {isRegister ? "Create account" : "Sign in"}
              <ScreenIcon name="arrow" />
            </button>
            {notice && <PreviewNotice>{notice}</PreviewNotice>}
          </form>
          <p className="auth-switch">
            {isRegister ? "Already have an account?" : "New to Folio?"}{" "}
            <Link href={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create an account"}</Link>
          </p>
          <div className="auth-security"><ScreenIcon name="lock" /> Your account details stay private.</div>
        </div>
        <p className="auth-legal">By continuing, you agree to our Terms and Privacy Policy.</p>
      </section>
    </main>
  );
}

export function WatchScreen({ videoId }: { videoId: string }) {
  const video = sampleVideos.find((item) => item.id === videoId) ?? sampleVideos[0];
  const [liked, setLiked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [comments, setComments] = useState([
    { name: "Olivia R.", initials: "OR", text: "This felt like taking a deep breath. Thank you for sharing it.", time: "2 hours ago" },
    { name: "Sam W.", initials: "SW", text: "Adding this place to my someday list.", time: "yesterday" },
  ]);
  const [comment, setComment] = useState("");

  function addComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!comment.trim()) return;
    setComments((current) => [{ name: "You", initials: "Y", text: comment.trim(), time: "just now" }, ...current]);
    setComment("");
  }

  return (
    <PortalShell>
      <div className="watch-layout">
        <div className="watch-main">
          <Thumbnail video={video} large />
          <div className="watch-title-row">
            <div>
              <p className="screen-eyebrow">{video.category.toUpperCase()} <span>·</span> {video.views} VIEWS</p>
              <h1>{video.title}</h1>
            </div>
            <div className="watch-actions">
              <button className={`screen-icon-action${liked ? " selected" : ""}`} type="button" aria-pressed={liked} onClick={() => setLiked(!liked)}>♡ <span>{liked ? "Liked" : "Like"}</span></button>
              <button className="screen-icon-action" type="button" onClick={() => navigator.clipboard?.writeText(window.location.href)}>↗ <span>Share</span></button>
            </div>
          </div>
          <div className="watch-channel-row">
            <div className="screen-avatar screen-avatar-large">{video.initials}</div>
            <div className="watch-channel-copy">
              <strong>{video.creator}</strong>
              <span>48.2K subscribers</span>
            </div>
            <button className={`screen-button${subscribed ? " screen-button-secondary" : ""}`} type="button" onClick={() => setSubscribed(!subscribed)}>
              {subscribed ? "Subscribed" : "Subscribe"}
            </button>
          </div>
          <div className="watch-description">
            <p>{video.views} views <span>·</span> Published {video.when}</p>
            <p>A little space to slow down, look around, and remember why we started exploring in the first place.</p>
          </div>
          <section className="comments-section">
            <div className="comments-heading">
              <h2>Conversation <span>{comments.length}</span></h2>
              <button type="button">Top comments⌄</button>
            </div>
            <form className="comment-composer" onSubmit={addComment}>
              <span className="screen-avatar">Y</span>
              <label>
                <span className="visually-hidden">Add a comment</span>
                <input value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Add a thoughtful comment..." />
              </label>
              <button type="submit" disabled={!comment.trim()}>Post</button>
            </form>
            <div className="comment-list">
              {comments.map((item, index) => (
                <article className="comment-item" key={`${item.name}-${index}`}>
                  <span className="screen-avatar">{item.initials}</span>
                  <div>
                    <p className="comment-byline"><strong>{item.name}</strong><span>{item.time}</span></p>
                    <p className="comment-text">{item.text}</p>
                    <button className="comment-like" type="button">♡ Like</button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
        <aside className="watch-sidebar">
          <p className="screen-eyebrow">UP NEXT FOR YOU</p>
          {sampleVideos.filter((item) => item.id !== video.id).slice(0, 4).map((item) => (
            <VideoTile key={item.id} video={item} />
          ))}
        </aside>
      </div>
    </PortalShell>
  );
}

export function ChannelScreen({ username }: { username: string }) {
  const [subscribed, setSubscribed] = useState(false);
  const [tab, setTab] = useState<"videos" | "posts">("videos");
  const displayName = username.replace(/[-_]/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

  return (
    <PortalShell>
      <div className="channel-cover">
        <span className="cover-caption">A CHANNEL FOR THE CURIOUS</span>
      </div>
      <section className="channel-profile">
        <div className="channel-avatar channel-avatar-lilac">MC</div>
        <div className="channel-profile-main">
          <p className="screen-eyebrow">CREATOR CHANNEL</p>
          <h1>{displayName || "Maya Chen"}</h1>
          <p className="channel-handle">@{username} <span>·</span> 84.2K subscribers <span>·</span> 26 videos</p>
          <p className="channel-bio">Films about taking the scenic route. Currently collecting little moments in Italy.</p>
        </div>
        <button className={`screen-button${subscribed ? " screen-button-secondary" : ""}`} type="button" onClick={() => setSubscribed(!subscribed)}>
          {subscribed ? "Subscribed" : "Subscribe"}
        </button>
      </section>
      <div className="screen-tabs" role="tablist" aria-label="Channel content">
        <button type="button" role="tab" aria-selected={tab === "videos"} className={tab === "videos" ? "active" : ""} onClick={() => setTab("videos")}>Videos</button>
        <button type="button" role="tab" aria-selected={tab === "posts"} className={tab === "posts" ? "active" : ""} onClick={() => setTab("posts")}>Posts</button>
        <span className="screen-tab-line" />
      </div>
      {tab === "videos" ? (
        <section className="screen-video-grid">
          {sampleVideos.slice(0, 4).map((video) => <VideoTile key={video.id} video={video} />)}
        </section>
      ) : (
        <section className="post-feed">
          <article className="creator-post">
            <div className="screen-avatar">MC</div>
            <div><p><strong>{displayName}</strong> <span>@{username} · 2 days ago</span></p><p>We took the road with no signs and found the loveliest little place for lunch. New film is up now — hope it feels like a small escape.</p><div className="post-image" /></div>
          </article>
          <article className="creator-post">
            <div className="screen-avatar">MC</div>
            <div><p><strong>{displayName}</strong> <span>@{username} · 1 week ago</span></p><p>A reminder to leave a little room in your plans for the things you didn&apos;t plan.</p></div>
          </article>
        </section>
      )}
    </PortalShell>
  );
}

export function StudioScreen() {
  return (
    <PortalShell>
      <PageIntro
        eyebrow="YOUR CREATOR SPACE"
        title={<>A good day to<br /><span>make something.</span></>}
        description="A clear view of your channel, your videos, and what your community is watching."
        action={<ButtonLink href="/studio/upload"><ScreenIcon name="upload" /> Upload video</ButtonLink>}
      />
      <div className="screen-stat-grid">
        <article className="screen-stat-card"><span>Total views</span><strong>128,490</strong><small>↗ 12.8% <span>this month</span></small></article>
        <article className="screen-stat-card"><span>Subscribers</span><strong>2,846</strong><small>↗ 8.4% <span>this month</span></small></article>
        <article className="screen-stat-card"><span>Videos published</span><strong>18</strong><small>Across your channel</small></article>
        <article className="screen-stat-card"><span>Total likes</span><strong>9,204</strong><small>Your work is resonating</small></article>
      </div>
      <section className="screen-section">
        <div className="screen-section-heading"><div><p className="screen-eyebrow">YOUR CHANNEL</p><h2>Recent videos</h2></div><Link href="/studio/upload" className="screen-text-link">Manage your videos <ScreenIcon name="arrow" /></Link></div>
        <div className="studio-video-list">
          {sampleVideos.slice(0, 4).map((video, index) => (
            <article className="studio-video-row" key={video.id}>
              <Link href={`/watch/${video.id}`} className="studio-video-thumb"><Thumbnail video={video} /></Link>
              <div className="studio-video-title"><strong>{video.title}</strong><span>{video.when}</span></div>
              <span className={`status-pill${index === 3 ? " status-draft" : ""}`}>{index === 3 ? "Draft" : "Published"}</span>
              <span className="studio-video-views">{video.views}<small> views</small></span>
              <Link className="row-edit-link" href={`/studio/videos/${video.id}/edit`}>Edit <span>↗</span></Link>
            </article>
          ))}
        </div>
      </section>
      <div className="screen-footnote"><ScreenIcon name="sparkles" /> Your dashboard is a calm little place to keep an eye on things.</div>
    </PortalShell>
  );
}

export function UploadScreen() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("Your upload details are ready. Connect the API to publish this video.");
  }

  return (
    <PortalShell>
      <PageIntro eyebrow="CREATOR STUDIO / NEW VIDEO" title={<>Put something<br /><span>good into the world.</span></>} description="Add a video, give it a little context, and choose a thumbnail that makes people curious." />
      <form className="upload-layout" onSubmit={handleSubmit}>
        <div className="upload-main-column">
          <section className="screen-panel upload-drop-panel">
            <div className="panel-heading"><div><p className="screen-eyebrow">01 / YOUR VIDEO</p><h2>Start with a file</h2></div><span className="required-note">Required</span></div>
            <label className="upload-dropzone">
              <input type="file" name="videoFile" accept="video/mp4,video/webm,video/ogg,video/quicktime,video/x-msvideo,video/x-matroska" required />
              <span className="upload-icon"><ScreenIcon name="upload" /></span>
              <strong>Drop your video here, or <span>browse files</span></strong>
              <small>MP4, MOV, WEBM or MKV · up to 100 MB</small>
            </label>
          </section>
          <section className="screen-panel">
            <div className="panel-heading"><div><p className="screen-eyebrow">02 / THE DETAILS</p><h2>Give it a title</h2></div></div>
            <div className="screen-form">
              <label className="screen-field"><span>Video title</span><input name="title" placeholder="A title that sounds like you" maxLength={100} required /></label>
              <label className="screen-field"><span>Description</span><textarea name="description" rows={5} placeholder="What should people know before they press play?" required /></label>
              <label className="screen-field"><span>Thumbnail <small>Required</small></span><input className="screen-file-input" name="thumbnail" type="file" accept="image/jpeg,image/png,image/webp" required /></label>
            </div>
          </section>
        </div>
        <aside className="upload-side-column">
          <section className="screen-panel">
            <p className="screen-eyebrow">PREVIEW</p>
            <div className="upload-preview"><div className="preview-play"><ScreenIcon name="play" /></div><span>YOUR THUMBNAIL</span></div>
            <p className="preview-help">Your video preview will appear here once you choose a file.</p>
          </section>
          <section className="screen-panel visibility-panel">
            <p className="screen-eyebrow">VISIBILITY</p>
            <label className="visibility-choice"><input type="radio" name="visibility" value="public" defaultChecked /><span><strong>Public</strong><small>Anyone can find and watch this video.</small></span></label>
            <label className="visibility-choice"><input type="radio" name="visibility" value="private" /><span><strong>Unlisted</strong><small>Only people with the link can watch.</small></span></label>
          </section>
          {notice && <PreviewNotice>{notice}</PreviewNotice>}
          <button className="screen-button screen-button-full" type="submit"><ScreenIcon name="upload" /> Publish video</button>
          <p className="form-footnote">You can edit these details or change visibility later.</p>
        </aside>
      </form>
    </PortalShell>
  );
}

export function EditVideoScreen({ videoId }: { videoId: string }) {
  const video = sampleVideos.find((item) => item.id === videoId) ?? sampleVideos[0];
  const [published, setPublished] = useState(true);
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("Changes are ready to save once the API is connected.");
  }

  return (
    <PortalShell>
      <div className="screen-breadcrumb"><Link href="/studio">Creator studio</Link><span>/</span><span>Edit video</span></div>
      <PageIntro eyebrow="VIDEO DETAILS" title={<>Make it feel<br /><span>like yours.</span></>} description="A few thoughtful details help the right people find your video." />
      <form className="edit-video-layout" onSubmit={handleSubmit}>
        <section className="screen-panel edit-form-panel">
          <div className="panel-heading"><div><p className="screen-eyebrow">EDITING VIDEO</p><h2>{video.title}</h2></div><Link className="screen-text-link" href={`/watch/${video.id}`}>Preview video <ScreenIcon name="arrow" /></Link></div>
          <div className="screen-form">
            <label className="screen-field"><span>Title</span><input defaultValue={video.title} name="title" maxLength={100} required /></label>
            <label className="screen-field"><span>Description</span><textarea name="description" rows={6} defaultValue="A little space to slow down, look around, and remember why we started exploring in the first place." required /></label>
            <label className="screen-field"><span>Replace thumbnail</span><input className="screen-file-input" name="thumbnail" type="file" accept="image/jpeg,image/png,image/webp" /></label>
          </div>
          <div className="publish-toggle-row">
            <div><strong>Publish video</strong><span>When published, your video can be watched by your audience.</span></div>
            <button className={`toggle-switch${published ? " checked" : ""}`} type="button" role="switch" aria-checked={published} onClick={() => setPublished(!published)}><span /></button>
          </div>
          {notice && <PreviewNotice>{notice}</PreviewNotice>}
          <div className="form-actions"><Link href="/studio" className="screen-button screen-button-secondary">Cancel</Link><button className="screen-button" type="submit">Save changes <ScreenIcon name="arrow" /></button></div>
        </section>
        <aside className="screen-panel edit-preview-panel">
          <p className="screen-eyebrow">CURRENT THUMBNAIL</p>
          <Thumbnail video={video} />
          <div className="edit-preview-caption"><strong>{video.title}</strong><span>{video.views} views · {video.when}</span></div>
        </aside>
      </form>
    </PortalShell>
  );
}

export function PlaylistsScreen() {
  const [playlists, setPlaylists] = useState([
    { id: "1", name: "Little escapes", description: "Films for when the world feels too loud.", count: 8, image: sampleVideos[0].image },
    { id: "2", name: "Things to make", description: "Ideas, process, and creative energy.", count: 5, image: sampleVideos[2].image },
    { id: "3", name: "Sunday listening", description: "A soundtrack for doing nothing much.", count: 12, image: sampleVideos[4].image },
  ]);
  const [name, setName] = useState("");
  const [notice, setNotice] = useState("");

  function createPlaylist(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) return;
    setPlaylists((current) => [...current, { id: String(Date.now()), name: name.trim(), description: "A new collection of good things.", count: 0, image: sampleVideos[5].image }]);
    setName("");
    setNotice("Playlist added to this preview.");
  }

  return (
    <PortalShell>
      <PageIntro eyebrow="YOUR COLLECTION" title={<>Keep the good<br /><span>ones close.</span></>} description="A place for the videos you want to come back to." />
      <form className="create-playlist-bar" onSubmit={createPlaylist}>
        <div className="playlist-create-mark"><ScreenIcon name="plus" /></div>
        <label><span className="visually-hidden">New playlist name</span><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Give a new playlist a name..." /></label>
        <button type="submit" disabled={!name.trim()}>Create playlist <ScreenIcon name="arrow" /></button>
      </form>
      {notice && <PreviewNotice>{notice}</PreviewNotice>}
      <div className="playlist-grid">
        {playlists.map((playlist) => (
          <Link className="playlist-card" href={`/playlists/${playlist.id}`} key={playlist.id}>
            <div className="playlist-cover" style={{ backgroundImage: `linear-gradient(180deg, transparent, color-mix(in srgb, var(--palette-deep) 80%, transparent)), url("${playlist.image}")` }}>
              <span className="playlist-play"><ScreenIcon name="play" /></span>
              <span className="playlist-count">{playlist.count} VIDEOS</span>
            </div>
            <h2>{playlist.name}</h2><p>{playlist.description}</p>
            <span className="playlist-open">Open playlist <ScreenIcon name="arrow" /></span>
          </Link>
        ))}
      </div>
    </PortalShell>
  );
}

export function PlaylistDetailScreen({ playlistId }: { playlistId: string }) {
  const [items, setItems] = useState(sampleVideos.slice(0, 4));
  const playlistName = playlistId === "2" ? "Things to make" : playlistId === "3" ? "Sunday listening" : "Little escapes";
  return (
    <PortalShell>
      <div className="screen-breadcrumb"><Link href="/playlists">Your playlists</Link><span>/</span><span>{playlistName}</span></div>
      <section className="playlist-detail-hero">
        <div className="playlist-detail-art" style={{ backgroundImage: `linear-gradient(90deg, color-mix(in srgb, var(--palette-deep) 92%, transparent), color-mix(in srgb, var(--palette-deep) 25%, transparent)), url("${sampleVideos[0].image}")` }} />
        <div className="playlist-detail-copy"><p className="screen-eyebrow">YOUR COLLECTION / PLAYLIST</p><h1>{playlistName}</h1><p>Films for when the world feels too loud.</p><span>{items.length} videos <span>·</span> Updated just now</span></div>
        <div className="playlist-detail-play"><ScreenIcon name="play" /></div>
      </section>
      <div className="screen-section-heading playlist-track-heading"><div><p className="screen-eyebrow">A LITTLE LINEUP</p><h2>Videos in this playlist</h2></div><span>{items.length} saved</span></div>
      <div className="playlist-video-list">
        {items.length > 0 ? items.map((video, index) => (
          <article className="playlist-video-row" key={video.id}>
            <span className="playlist-index">{String(index + 1).padStart(2, "0")}</span>
            <Link className="playlist-row-thumb" href={`/watch/${video.id}`}><Thumbnail video={video} /></Link>
            <div className="playlist-row-info"><Link href={`/watch/${video.id}`}>{video.title}</Link><span>{video.creator} <span>·</span> {video.duration}</span></div>
            <button className="remove-video" type="button" aria-label={`Remove ${video.title}`} onClick={() => setItems((current) => current.filter((item) => item.id !== video.id))}>×</button>
          </article>
        )) : <div className="screen-empty">This playlist is ready for its next video.</div>}
      </div>
    </PortalShell>
  );
}

export function LikedScreen() {
  const liked = sampleVideos.slice(0, 3);
  return (
    <PortalShell>
      <PageIntro eyebrow="YOUR COLLECTION / LIKES" title={<>The ones that<br /><span>stayed with you.</span></>} description="Videos you liked along the way, all gathered in one place." />
      <div className="screen-section-heading"><div><p className="screen-eyebrow">A GOOD COLLECTION</p><h2>Liked videos <span className="count-badge">{liked.length}</span></h2></div><span className="screen-sort-label">Recently liked⌄</span></div>
      {liked.length ? <section className="screen-video-grid">{liked.map((video) => <VideoTile key={video.id} video={video} />)}</section> : <div className="screen-empty"><span className="empty-symbol">♡</span><h2>No likes yet</h2><p>When a video speaks to you, tap the heart and you can find it here.</p><ButtonLink href="/">Find something good <ScreenIcon name="arrow" /></ButtonLink></div>}
    </PortalShell>
  );
}

export function HistoryScreen() {
  return (
    <PortalShell>
      <PageIntro eyebrow="YOUR COLLECTION / HISTORY" title={<>Pick up where<br /><span>you left off.</span></>} description="A quiet record of the things you’ve watched lately." action={<button className="screen-button screen-button-secondary" type="button">Clear history</button>} />
      <div className="history-tools"><span>Recently watched</span><button type="button">All activity⌄</button></div>
      <div className="history-list">
        <p className="history-date">TODAY <span>·</span> DECEMBER 8</p>
        {sampleVideos.slice(0, 2).map((video, index) => (
          <article className="history-row" key={video.id}>
            <span className="history-time">{index === 0 ? "10:42 AM" : "9:18 AM"}</span>
            <Link className="history-thumb" href={`/watch/${video.id}`}><Thumbnail video={video} /></Link>
            <div className="history-copy"><Link href={`/watch/${video.id}`}>{video.title}</Link><span>{video.creator} <span>·</span> {video.duration}</span><div className="watch-progress"><span style={{ width: index === 0 ? "68%" : "100%" }} /></div></div>
            <button type="button" className="history-more" aria-label={`More options for ${video.title}`}>···</button>
          </article>
        ))}
        <p className="history-date history-date-spaced">YESTERDAY <span>·</span> DECEMBER 7</p>
        {sampleVideos.slice(2, 5).map((video) => (
          <article className="history-row" key={video.id}>
            <span className="history-time">Yesterday</span>
            <Link className="history-thumb" href={`/watch/${video.id}`}><Thumbnail video={video} /></Link>
            <div className="history-copy"><Link href={`/watch/${video.id}`}>{video.title}</Link><span>{video.creator} <span>·</span> {video.duration}</span><div className="watch-progress"><span style={{ width: "100%" }} /></div></div>
            <button type="button" className="history-more" aria-label={`More options for ${video.title}`}>···</button>
          </article>
        ))}
      </div>
    </PortalShell>
  );
}

export function SubscriptionsScreen() {
  const [following, setFollowing] = useState(sampleChannels.map((channel) => channel.username));
  function toggleFollowing(username: string) {
    setFollowing((current) => current.includes(username) ? current.filter((item) => item !== username) : [...current, username]);
  }

  return (
    <PortalShell>
      <PageIntro eyebrow="YOUR PEOPLE" title={<>Good things come<br /><span>from good people.</span></>} description="Creators you follow, and the thoughtful things they’ve been making." />
      <div className="subscription-summary"><div className="subscription-avatars">{sampleChannels.map((channel) => <span className={`channel-avatar ${channel.className}`} key={channel.username}>{channel.initials}</span>)}</div><span>You&apos;re following <strong>{following.length} creators</strong></span></div>
      <div className="screen-section-heading"><div><p className="screen-eyebrow">YOUR CREATOR CIRCLE</p><h2>Channels you follow</h2></div><span className="screen-sort-label">Recently updated⌄</span></div>
      <section className="subscription-grid">
        {sampleChannels.map((channel, index) => (
          <article className="subscription-card" key={channel.username}>
            <div className={`channel-avatar ${channel.className}`}>{channel.initials}</div>
            <div className="subscription-card-copy"><Link href={`/channel/${channel.username}`}>{channel.name}</Link><span>@{channel.username}</span><p>{channel.category}</p><small>{channel.subscribers} subscribers</small></div>
            <button className={`screen-button screen-button-small${following.includes(channel.username) ? " screen-button-secondary" : ""}`} type="button" onClick={() => toggleFollowing(channel.username)}>{following.includes(channel.username) ? "Following" : "Follow"}</button>
            <Link className="subscription-latest" href={`/watch/${sampleVideos[index].id}`}><Thumbnail video={sampleVideos[index]} /><span>Latest video <strong>{sampleVideos[index].title}</strong></span></Link>
          </article>
        ))}
      </section>
    </PortalShell>
  );
}

export function SettingsScreen() {
  const [tab, setTab] = useState<"profile" | "password">("profile");
  const [notice, setNotice] = useState("");
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("Your changes are ready to save when account settings are connected to the API.");
  }

  return (
    <PortalShell>
      <PageIntro eyebrow="YOUR ACCOUNT" title={<>Make yourself<br /><span>at home.</span></>} description="A few details about you, all in one place." />
      <div className="settings-layout">
        <nav className="settings-nav" aria-label="Settings sections">
          <button className={tab === "profile" ? "active" : ""} type="button" onClick={() => setTab("profile")}>Profile details</button>
          <button className={tab === "password" ? "active" : ""} type="button" onClick={() => setTab("password")}>Password & security</button>
          <div className="settings-nav-note"><ScreenIcon name="lock" /><span>Your personal details are only visible to you.</span></div>
        </nav>
        <section className="screen-panel settings-panel">
          {tab === "profile" ? (
            <form className="screen-form" onSubmit={handleSubmit}>
              <div className="settings-panel-heading"><p className="screen-eyebrow">PROFILE DETAILS</p><h2>The basics</h2><p>How you show up around Folio.</p></div>
              <div className="settings-photo-row"><div className="channel-avatar channel-avatar-lilac">MC</div><div><strong>Your profile photo</strong><span>A friendly face goes a long way.</span></div><label className="screen-button screen-button-secondary screen-button-small">Change<input className="visually-hidden" type="file" name="avatar" accept="image/jpeg,image/png,image/webp" /></label></div>
              <label className="screen-field"><span>Full name</span><input name="fullname" defaultValue="Maya Chen" required /></label>
              <label className="screen-field"><span>Username</span><input name="username" defaultValue="mayachen" required /></label>
              <label className="screen-field"><span>Email address</span><input name="email" type="email" defaultValue="maya@example.com" required /></label>
              <div className="settings-cover-row"><div><strong>Channel cover image</strong><span>A wide image for the top of your channel.</span></div><label className="screen-button screen-button-secondary screen-button-small">Upload cover<input className="visually-hidden" type="file" name="coverImage" accept="image/jpeg,image/png,image/webp" /></label></div>
              {notice && <PreviewNotice>{notice}</PreviewNotice>}
              <div className="form-actions"><button className="screen-button" type="submit">Save changes <ScreenIcon name="arrow" /></button></div>
            </form>
          ) : (
            <form className="screen-form" onSubmit={handleSubmit}>
              <div className="settings-panel-heading"><p className="screen-eyebrow">PASSWORD & SECURITY</p><h2>Keep your account safe</h2><p>Choose a password you haven&apos;t used before.</p></div>
              <label className="screen-field"><span>Current password</span><input name="oldPassword" type="password" autoComplete="current-password" required /></label>
              <label className="screen-field"><span>New password</span><input name="newPassword" type="password" minLength={8} autoComplete="new-password" required /></label>
              <label className="screen-field"><span>Confirm new password</span><input name="confirmPassword" type="password" minLength={8} autoComplete="new-password" required /></label>
              <div className="security-callout"><ScreenIcon name="lock" /><span>Use at least 8 characters. Your password is encrypted before it is stored.</span></div>
              {notice && <PreviewNotice>{notice}</PreviewNotice>}
              <div className="form-actions"><button className="screen-button" type="submit">Update password <ScreenIcon name="arrow" /></button></div>
            </form>
          )}
        </section>
      </div>
    </PortalShell>
  );
}
