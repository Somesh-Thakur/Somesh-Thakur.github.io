import { InkEngine } from "@/components/InkEngine";
import { PencilTrail } from "@/components/PencilTrail";
import { Crumple } from "@/components/Crumple";
import { Mark, Sketch } from "@/components/Sketch";
import {
  Arrow, BoomtownSketch, Icon, InkButton, RecordSketch, ReelSketch, Sparkle, Squiggle, Tick,
} from "@/components/Doodles";
import { GamePlayer } from "@/components/GamePlayer";
import { LoopClip } from "@/components/LoopClip";
import { BookmarkTabs } from "@/components/BookmarkTabs";
import { DrawMode } from "@/components/DrawMode";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Achievements, AchievementCount, SoundToggle } from "@/components/Achievements";
import { Guestbook, VisitorCount } from "@/components/Guestbook";
import { games, moreProjects, socials } from "@/lib/content";
import { getActivity } from "@/lib/github";
import { fmtCount, getStats } from "@/lib/stats";
import { hasSupabase } from "@/lib/supabase";
import "./page.css";

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

const spindleFeatures = [
  "Full songs, not previews",
  "Live lyrics, Hinglish included",
  "Karaoke mode",
  "Playlists that sync across phone, PC and web",
];

const stillframeFeatures = [
  "Videos, GIFs, web pages and 8 animated scenes behind your icons",
  "Unloads completely the moment a game goes fullscreen",
  "See-through taskbar: clear, acrylic, blur or tinted",
  "A different wallpaper on every screen, playlists and app rules",
  "No admin rights, no ads, no accounts, no telemetry",
];

const netDoctorFeatures = [
  "Speed test that marks every lag spike, plus lag under load",
  "Real ping to Steam's relay servers around the world",
  "Deep scan: is it your PC, WiFi, router or provider?",
  "One-click fixes, each one saved first so Undo puts it back",
  "Pre-game cleanup of apps eating CPU, memory or bandwidth",
];

const toonreelFeatures = [
  "Write a skit, get a 1080×1920 reel",
  "Blocky 3D or flat 2D characters, lip-synced",
  "Free voices in 400+ languages, Hindi and Hinglish too",
  "Word-by-word captions, crowds and quizzes",
  "No subscription, no watermark",
];

const tools = ["Unity 6", "C#", "Godot 4", "GDScript", "C++", "Rust", "HLSL / Direct3D 11", "three.js", "TypeScript", "WebRTC", "React", "Supabase", "Tauri", "Python"];

/** "The hard part" note under a project: what was actually difficult to build. */
function HardPart({ children, href }: { children: React.ReactNode; href?: string | null }) {
  return (
    <div className="hard-part">
      <p className="note hard-kicker">the hard part</p>
      <p>{children}</p>
      {href && <a className="hard-link" href={href}>Read how I built it</a>}
    </div>
  );
}

export default async function Home() {
  const [activity, stats] = await Promise.all([getActivity(), getStats()]);
  const itchViews = Object.values(stats.itch).reduce((n, g) => n + g.views, 0);
  const counts = [
    stats.contributions != null && { n: stats.contributions, label: "GitHub contributions in the past year" },
    itchViews > 0 && { n: itchViews, label: "views of my games on itch.io" },
    stats.publicRepos != null && { n: stats.publicRepos, label: "public repos" },
    stats.stars != null && stats.stars > 0 && { n: stats.stars, label: "stars on GitHub" },
  ].filter(Boolean) as { n: number; label: string }[];

  const tabs = [
    { id: "games", label: "Games" },
    { id: "spindle", label: "Spindle" },
    { id: "toonreel", label: "ToonReel" },
    { id: "stillframe", label: "Stillframe" },
    { id: "netdoctor", label: "Net Doctor" },
    { id: "about", label: "About me" },
    ...(hasSupabase ? [{ id: "guestbook", label: "Guestbook" }] : []),
    { id: "contact", label: "Say hi" },
  ];
  const contactPage = hasSupabase ? 11 : 10;

  return (
    <>
      <a className="skip" href="#games">Skip to games</a>
      <div className="binding" aria-hidden="true" />
      <div className="page-edge" aria-hidden="true" />
      <PencilTrail />
      <InkEngine />
      <Crumple />
      <BookmarkTabs tabs={tabs} extra={[{ label: "Resume (PDF)", href: "/Somesh-Thakur-Resume.pdf" }]} />
      <DrawMode />
      <SoundToggle />
      <ThemeToggle />
      <Achievements />

      <main>
        {/* ───────── p.1 hello ───────── */}
        <section className="page hello" id="hello" aria-labelledby="hello-title">
          <span className="folio">p. 1</span>
          <div className="hello-grid">
            <div className="hello-copy">
              <p className="note hello-kicker" data-write="load" data-delay="0.1">property of Somesh</p>
              <h1 id="hello-title" className="hello-title">
                <span>Hi, I&apos;m</span>{" "}
                <span className="hello-name">
                  <Mark kind="underline" color="var(--terracotta)" delay={0.3} seed={8}>Somesh.</Mark>
                </span>
              </h1>
              <p className="lede hello-lede">
                I make games, like a browser fighting game where your phone is the controller and an RC
                sim with real physics, and the tools I wish existed, from a music player to live wallpapers
                that step aside when you play. First-year CSE (Gaming Tech) student at SRM KTR.
              </p>
              <div className="btns hello-btns">
                <InkButton href="#games" fill seed={3}>Play my games</InkButton>
                <InkButton href="/Somesh-Thakur-Resume.pdf" seed={6} external>Resume (PDF)</InkButton>
              </div>
            </div>

            <figure className="hello-portrait">
              <img
                src="/pfp-640.webp"
                srcSet="/pfp-640.webp 640w, /pfp.webp 1024w"
                sizes="(max-width: 820px) 300px, 440px"
                alt="Hand-drawn portrait of Somesh in glasses and a black hoodie"
                width={1024}
                height={1024}
                fetchPriority="high"
              />
              <figcaption className="note hello-caption">
                <Arrow d="curl" className="hello-arrow" />
                <span data-write="load" data-delay="0.6">me, probably debugging</span>
              </figcaption>
            </figure>
          </div>
          <a href="#games" className="turn note">
            <span>turn the page</span>
            <Arrow d="down" className="turn-arrow" delay={0.8} />
          </a>
        </section>

        {/* ───────── p.2 games ───────── */}
        <section className="page games" id="games" aria-labelledby="games-title">
          <span className="folio">p. 2</span>
          <h2 id="games-title" data-write>Games you can play right now</h2>
          <p className="games-intro">
            Two run right in your browser, and Propline is a free download for Windows. No accounts,{" "}
            <Mark kind="highlight">no ads</Mark>.
          </p>
          <div className="game-list">
            {games.map((g, i) => {
              return (
                <article key={g.id} className={`game game-${i}`}>
                  <div className="game-side">
                    <div className="game-art">
                      <span className="tape" style={{ top: -12, left: i ? "auto" : 24, right: i ? 24 : "auto", transform: `rotate(${i ? 5 : -6}deg)` }} />
                      <GamePlayer uploadId={g.uploadId} title={g.title} href={g.href} note={g.playNote} label={g.playLabel}>
                        {g.clip ? (
                          <div className="art-clip">
                            <LoopClip src={g.clip.src} poster={g.clip.poster} label={`${g.title} gameplay: two fighters trading weapon strikes`} />
                          </div>
                        ) : (
                          <BoomtownSketch />
                        )}
                      </GamePlayer>
                    </div>
                    <div className="shots">
                      {g.shots.map((s, k) => (
                        <figure key={s} className="shot" style={{ ["--tilt" as string]: `${(k ? 3 : -2.5) * (i ? -1 : 1)}deg` }}>
                          <span className="tape tape-sm" />
                          <img src={s} alt={`${g.title} screenshot ${k + 1}`} width={347} height={195} loading="lazy" decoding="async" />
                        </figure>
                      ))}
                    </div>
                  </div>
                  <div className="game-copy">
                    <h3 data-write>{g.title}</h3>
                    <p className="made">{g.made}</p>
                    <p>{g.line}</p>
                    <ul className="tags" aria-label="Tags">
                      {g.tags.map((t, k) => (
                        <li key={t}><Mark kind="circle" color={["var(--olive)", "var(--mustard)", "var(--terracotta)"][k % 3]} seed={k + i * 5} delay={0.3 + k * 0.2}>{t}</Mark></li>
                      ))}
                    </ul>
                    {g.built && <HardPart href={g.caseStudy}>{g.built}</HardPart>}
                    <InkButton href={g.href} fill seed={10 + i} external>Play on itch.io</InkButton>
                  </div>
                </article>
              );
            })}

            {/* Propline is a Windows download, not an itch.io browser embed, so it has its own card */}
            <article className="game game-2">
              <div className="game-side">
                <figure className="game-art propline-art">
                  <span className="tape" style={{ top: -12, left: 24, transform: "rotate(-6deg)" }} />
                  <img
                    src="/work/propline-drone.webp"
                    alt="Propline: an FPV drone flying over a mountain valley"
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <div className="shots">
                  <figure className="shot" style={{ ["--tilt" as string]: "-2.5deg" }}>
                    <span className="tape tape-sm" />
                    <img src="/work/propline-car.webp" alt="Propline: an RC monster truck on the dirt track" width={960} height={540} loading="lazy" decoding="async" />
                  </figure>
                  <figure className="shot" style={{ ["--tilt" as string]: "3deg" }}>
                    <span className="tape tape-sm" />
                    <img src="/work/propline-plane.webp" alt="Propline: an RC motor glider in the air" width={960} height={540} loading="lazy" decoding="async" />
                  </figure>
                </div>
              </div>
              <div className="game-copy">
                <h3 data-write>Propline</h3>
                <p className="made">Solo project, made in Unity 6. Released on 12 Dec 2026.</p>
                <p>
                  A realistic RC simulator: fly FPV drones, drive six classes of RC car and pilot RC planes
                  across seven maps, with replays and cinematic cameras. Built for an Xbox controller.
                </p>
                <ul className="tags" aria-label="Tags">
                  {["Simulator", "FPV drones", "Windows"].map((t, k) => (
                    <li key={t}><Mark kind="circle" color={["var(--olive)", "var(--mustard)", "var(--terracotta)"][k % 3]} seed={k + 12} delay={0.3 + k * 0.2}>{t}</Mark></li>
                  ))}
                </ul>
                <HardPart>
                  Physics a real pilot believes. It steps 1,000 times a second, and every motor, prop and battery is
                  simulated, so throttle punch, prop wash and voltage sag feel right. Cars get real suspension and
                  grip that changes with the surface; planes get lift, stall and wind.
                </HardPart>
                <InkButton href="https://propline.someshthakur.tech/" fill seed={13} external>Download for Windows</InkButton>
              </div>
            </article>
          </div>
        </section>

        {/* ───────── p.3 spindle ───────── */}
        <section className="page spindle" id="spindle" aria-labelledby="spindle-title">
          <span className="folio">p. 3</span>
          <div className="spindle-grid">
            <div>
              <h2 id="spindle-title" data-write>Spindle</h2>
              <p className="made">Solo project. Started in Oct 2026 and still updated every week.</p>
              <p className="lede">
                I built Spindle because I wanted a music player that works my way. It runs on your phone,
                your PC and the web, and your songs, lyrics and playlists follow you everywhere.
              </p>
              <ul className="checklist">
                {spindleFeatures.map((f, i) => (
                  <li key={f}><Tick delay={i * 0.25} /><span>{f}</span></li>
                ))}
              </ul>
              <p className="note stack-note">made with React, Supabase and Tauri</p>
              <HardPart href="/work/spindle/">
                Keeping one library in sync across a phone, a browser and a desktop app. Each device sends only
                what changed, the database merges entry by entry, and the other devices get told to pull.
              </HardPart>
              <div className="btns">
                <InkButton href="https://spindle.someshthakur.tech/" fill seed={14} external>Open Spindle</InkButton>
                <InkButton href="https://github.com/Somesh-Thakur/spindle" seed={15} external>Read the code</InkButton>
              </div>
            </div>
            <RecordSketch />
          </div>
        </section>

        {/* ───────── p.4 toonreel ───────── */}
        <section className="page spindle toonreel" id="toonreel" aria-labelledby="toonreel-title">
          <span className="folio">p. 4</span>
          <div className="spindle-grid">
            <ReelSketch />
            <div>
              <h2 id="toonreel-title" data-write>ToonReel</h2>
              <p className="made">Solo project. Built in Nov 2026.</p>
              <p className="lede">
                Write a skit, get a cartoon reel. ToonReel is a free, open-source skill for AI agents like
                Claude Code that turns a script into a lip-synced 3D or 2D cartoon for Instagram Reels,
                YouTube Shorts and TikTok. It runs on your own computer.
              </p>
              <ul className="checklist">
                {toonreelFeatures.map((f, i) => (
                  <li key={f}><Tick delay={i * 0.25} /><span>{f}</span></li>
                ))}
              </ul>
              <p className="note stack-note">works with Claude Code, Codex, Gemini CLI and Cursor</p>
              <HardPart href="/work/toonreel/">
                Text-to-speech mangles Hindi and English mixed together. So before rendering, every line is
                voiced and transcribed back with Whisper, and any word that comes back wrong gets reworded.
              </HardPart>
              <div className="btns">
                <InkButton href="https://someshthakur.tech/toonreel/" fill seed={16} external>Try the studio</InkButton>
                <InkButton href="https://github.com/Somesh-Thakur/toonreel" seed={17} external>Read the code</InkButton>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── p.5 stillframe ───────── */}
        <section className="page spindle stillframe" id="stillframe" aria-labelledby="stillframe-title">
          <span className="folio">p. 5</span>
          <div className="spindle-grid">
            <div>
              <h2 id="stillframe-title" data-write>Stillframe</h2>
              <p className="made">Solo project. Released on 29 Nov 2026.</p>
              <p className="lede">
                Live wallpapers for Windows 11 that step aside when you play. The part that stays running is a
                small C++ player that draws scenes with Direct3D 11 and decodes video on the GPU, and it frees
                all of it the moment a game goes fullscreen.
              </p>
              <ul className="checklist">
                {stillframeFeatures.map((f, i) => (
                  <li key={f}><Tick delay={i * 0.25} /><span>{f}</span></li>
                ))}
              </ul>
              <p className="note stack-note">made with C++, Direct3D 11, HLSL and WinUI 3</p>
              <HardPart>
                Spotting every kind of game. Exclusive fullscreen shows up through a Windows API, but borderless
                games look like any other window, so the player also checks whether the window in front covers its
                whole monitor. Then it releases the video decoders, textures and the Direct3D device, so a 1080p
                video that costs about 6 to 8% of a CPU core drops to 0%.
              </HardPart>
              <div className="btns">
                <InkButton href="https://someshthakur.tech/Stillframe/" fill seed={20} external>See Stillframe</InkButton>
                <InkButton href="https://github.com/Somesh-Thakur/Stillframe" seed={21} external>Read the code</InkButton>
              </div>
            </div>
            <figure className="shot stillframe-shot" style={{ ["--tilt" as string]: "1.6deg" }}>
              <span className="tape tape-sm" />
              <img
                src="/work/stillframe.webp"
                alt="Stillframe's Discover page: animated scenes called Aurora, Dusk ocean, Fireflies, Lava lamp, Liquid and Pulse ring"
                width={1100}
                height={706}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </section>

        {/* ───────── p.6 gamer net doctor ───────── */}
        <section className="page spindle stillframe" id="netdoctor" aria-labelledby="netdoctor-title">
          <span className="folio">p. 6</span>
          <div className="spindle-grid">
            <div>
              <h2 id="netdoctor-title" data-write>Gamer Net Doctor</h2>
              <p className="made">Solo project. Released on 9 Dec 2026.</p>
              <p className="lede">
                Find out why your game lags, then fix it in one click. A free Windows app with a speed test
                that shows lag spikes, a deep scan that finds where the problem is, and a pre-game cleanup.
              </p>
              <ul className="checklist">
                {netDoctorFeatures.map((f, i) => (
                  <li key={f}><Tick delay={i * 0.25} /><span>{f}</span></li>
                ))}
              </ul>
              <p className="note stack-note">made with Rust, Tauri and Svelte</p>
              <HardPart>
                Telling where lag comes from. The scan pings your router and the internet at the same time:
                packet loss that starts at the router points at your WiFi or router, loss that only shows up
                further out points at your provider. Lag under load comes from comparing response times while
                idle against response times during a full-speed download.
              </HardPart>
              <div className="btns">
                <InkButton href="https://someshthakur.tech/gamer-net-doctor/" fill seed={22} external>See Net Doctor</InkButton>
                <InkButton href="https://github.com/Somesh-Thakur/gamer-net-doctor" seed={23} external>Read the code</InkButton>
              </div>
            </div>
            <figure className="shot stillframe-shot" style={{ ["--tilt" as string]: "-1.4deg" }}>
              <span className="tape tape-sm" />
              <img
                src="/work/gamer-net-doctor.webp"
                alt="Gamer Net Doctor after a speed test: 244 Mbps download with amber lag-spike marks, ping, jitter, packet loss and the path from your PC to the game server"
                width={1099}
                height={720}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </section>

        {/* ───────── p.7 on my desk: work in progress ───────── */}
        <section className="page desk" id="desk" aria-labelledby="desk-title">
          <span className="folio">p. 7</span>
          <h2 id="desk-title" data-write>On my desk right now</h2>
          <p className="lede desk-intro">What I&apos;m building at the moment. It&apos;s early, so this is a work-in-progress shot.</p>
          <div className="desk-grid">
            <article className="desk-item">
              <figure className="shot" style={{ ["--tilt" as string]: "1.4deg" }}>
                <span className="tape tape-sm" />
                <img src="/work/clear-seat.webp" alt="Clear Seat: a 3D model of an arena seen from above, with numbered seating sections around a lit stage" width={748} height={719} loading="lazy" decoding="async" />
              </figure>
              <h3>Clear Seat</h3>
              <p className="made">Solo project, in development.</p>
              <p>
                A better way to sell tickets. Buyers pick a section on a 3D model of the venue, then choose their
                seats row by row. It handles arenas and theatres, and venues get a room planner and an embed for
                their own website.
              </p>
            </article>
          </div>
        </section>

        {/* ───────── p.8 smaller things ───────── */}
        <section className="page drawer" id="projects" aria-labelledby="projects-title">
          <span className="folio">p. 8</span>
          <div className="drawer-head">
            <div>
              <h2 id="projects-title" data-write>Smaller things</h2>
              <p className="lede">Tools I made because I needed them.</p>
            </div>
            <aside className="sticky sticky-mustard now-note" aria-label="What I'm working on right now">
              <span className="tape tape-sm" />
              <p className="now-kicker">Right now</p>
              <p>
                Working on{" "}
                <a href={activity?.repoUrl ?? "https://github.com/Somesh-Thakur/spindle"} target="_blank" rel="noopener noreferrer">
                  {activity?.repo ?? "spindle"}
                </a>
              </p>
              {activity?.message && <p className="now-msg">&ldquo;{activity.message}&rdquo;</p>}
              {activity ? (
                <p className="now-meta">
                  last push {fmtDate(activity.when)}
                  {activity.pushesThisWeek > 1 && `, ${activity.pushesThisWeek} pushes this week`}
                </p>
              ) : (
                <p className="now-meta">updated every morning from GitHub</p>
              )}
            </aside>
          </div>
          <ul className="more-list">
            {moreProjects.map((p) => (
              <li key={p.title}>
                <a href={p.href} target="_blank" rel="noopener noreferrer">{p.title}</a>
                <span>{p.what}</span>
              </li>
            ))}
          </ul>
          <div className="btns">
            <InkButton href="https://github.com/Somesh-Thakur?tab=repositories" seed={19} external>Everything else on GitHub</InkButton>
          </div>
        </section>

        {/* ───────── p.9 character sheet ───────── */}
        <section className="page sheet" id="about" aria-labelledby="about-title">
          <span className="folio">p. 9</span>
          <h2 id="about-title" data-write>About me: character sheet</h2>
          <p className="lede about-bio">
            I&apos;m Somesh Sanjay Thakur, also known as Mark60a2: a game developer and first-year B.Tech CSE
            (Gaming Technology) student at SRM Institute of Science and Technology, Kattankulathur. I made
            Propline, a realistic RC simulator, and Blood Oath, a browser fighting game you play with your phone,
            plus tools like Stillframe, Gamer Net Doctor, Spindle and ToonReel.
          </p>
          <div className="sheet-box">
            <Sketch
              w={1000} h={600} stretch className="sheet-frame"
              shapes={[{ type: "rect", x: 4, y: 4, w: 992, h: 592 }]}
              opts={{ stroke: "var(--ink)", strokeWidth: 2, seed: 61 }}
            />
            <dl className="sheet-top">
              <div><dt>Name</dt><dd>Somesh Sanjay Thakur</dd></div>
              <div><dt>Also known as</dt><dd>Mark60a2</dd></div>
              <div><dt>Class</dt><dd>Game developer</dd></div>
              <div><dt>Level</dt><dd>1st year</dd></div>
            </dl>
            <Sketch
              w={1000} h={12} stretch className="sheet-rule"
              shapes={[{ type: "line", x1: 0, y1: 6, x2: 1000, y2: 7 }]}
              opts={{ stroke: "var(--ink)", strokeWidth: 2, seed: 62, roughness: 2 }}
            />
            <div className="sheet-body">
              <div>
                <h3>Guild</h3>
                <p>SRM Institute of Science and Technology, Kattankulathur. B.Tech CSE with a specialisation in Gaming Technology.</p>
                <h3>Usually found</h3>
                <p>
                  Making games for game night, and the hard parts underneath them: netcode, rendering
                  and shaders. When I need a tool that doesn&apos;t exist, I build that too.
                </p>
              </div>
              <div>
                <h3>Inventory</h3>
                <ul className="inventory">
                  {tools.map((t, i) => (
                    <li key={t} style={{ ["--tilt" as string]: `${(i % 3 - 1) * 2}deg` }}>{t}</li>
                  ))}
                </ul>
                <h3>Counted so far</h3>
                <ul className="counts">
                  {counts.map((c) => (
                    <li key={c.label}>
                      <strong className="count-n">{fmtCount(c.n)}</strong>
                      <span>{c.label}</span>
                    </li>
                  ))}
                </ul>
                <p className="counts-note">updated every morning from GitHub{itchViews > 0 && " and itch.io"}</p>
              </div>
            </div>
            <Sparkle className="sheet-spark" />
          </div>
        </section>

        {/* ───────── p.10 guestbook (only when Supabase is connected) ───────── */}
        {hasSupabase && (
          <section className="page guest" id="guestbook" aria-labelledby="guest-title">
            <span className="folio">p. 10</span>
            <h2 id="guest-title" data-write>Sign the guestbook</h2>
            <p className="lede">
              Leave a note, a doodle, or both. It sticks to this page for everyone to see. I read every
              note, and anything rude gets taken down.
            </p>
            <Guestbook />
          </section>
        )}

        {/* ───────── contact ───────── */}
        <section className="page contact" id="contact" aria-labelledby="contact-title">
          <span className="folio">p. {contactPage}</span>
          <h2 id="contact-title" data-write>Come say hi</h2>
          <p className="lede">
            I&apos;m looking for game development internships, and I&apos;m always up for playtesting
            and collabs. Pick a door, or grab my{" "}
            <a href="/Somesh-Thakur-Resume.pdf" target="_blank" rel="noopener noreferrer">resume (PDF)</a>.
          </p>
          <ul className="doors">
            {socials.map((s, i) => (
              <li key={s.id}>
                <a href={s.href} {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <Icon name={s.icon} seed={i + 3} />
                  <span className="door-label">{s.label}</span>
                  <span className="door-handle">{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
          <Squiggle className="end-squiggle" />
          <footer className="colophon">
            <p className="note">thanks for flipping through.</p>
            {hasSupabase && <VisitorCount />}
            <AchievementCount />
            <p className="colophon-small">
              Drawn by Somesh, 2026. Every line is rough.js, inked in with GSAP as you scroll.
              Press <kbd>D</kbd> to draw on the page.
            </p>
            <a href="#hello-title" className="note back">back to page 1</a>
          </footer>
        </section>
      </main>
    </>
  );
}
