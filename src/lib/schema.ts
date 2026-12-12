// Structured data (JSON-LD) for search engines and AI answers: who Somesh is, and which
// projects are his. Everything here is also said in plain text on the page; keep them in step.

const SITE = "https://someshthakur.tech";
const PERSON = `${SITE}/#person`;

export const bio =
  "Somesh Thakur (Somesh Sanjay Thakur, also known as Mark60a2) is a game developer and first-year B.Tech CSE (Gaming Technology) student at SRM Institute of Science and Technology, Kattankulathur. He made Propline, a realistic RC simulator, and Blood Oath, a browser fighting game played with phones as controllers, plus tools such as Stillframe, Gamer Net Doctor, Spindle and ToonReel.";

const author = { "@id": PERSON };

const projects = [
  { type: "VideoGame", name: "Propline", url: "https://propline.someshthakur.tech/", date: "2026-12-12", os: "Windows",
    description: "A realistic RC simulator for FPV drones, RC cars and RC planes, with physics stepped 1,000 times a second. Made in Unity 6." },
  { type: "VideoGame", name: "Blood Oath", url: "https://mark60a2.itch.io/blood-oath", date: "2026-11-04", os: "Web browser",
    description: "A 2.5D weapons fighting game for the browser where every player's phone becomes their controller, with rollback netcode for online fights." },
  { type: "VideoGame", name: "Boomtown Tycoon", url: "https://mark60a2.itch.io/boomtown-tycoon", date: "2026-11-07", os: "Web browser",
    description: "A multiplayer Indian board game: buy cities from Patna to Mumbai and outplay your friends." },
  { type: "SoftwareApplication", name: "Stillframe", url: "https://someshthakur.tech/Stillframe/", date: "2026-11-29", os: "Windows 11", category: "UtilitiesApplication",
    description: "Live wallpapers for Windows 11 that unload completely when a game goes fullscreen. Native C++ with Direct3D 11." },
  { type: "SoftwareApplication", name: "Gamer Net Doctor", url: "https://someshthakur.tech/gamer-net-doctor/", date: "2026-12-09", os: "Windows", category: "UtilitiesApplication",
    description: "A free Windows app that finds out why your game lags and fixes it: speed test with lag spikes, deep scan and pre-game cleanup. Built in Rust." },
  { type: "SoftwareApplication", name: "Spindle", url: "https://spindle.someshthakur.tech/", os: "Web, Android, iOS, Windows", category: "MultimediaApplication",
    description: "A music player with live lyrics and karaoke whose library syncs across phone, web and a Windows app." },
  { type: "SoftwareApplication", name: "ToonReel", url: "https://someshthakur.tech/toonreel/", date: "2026-11-23", os: "Windows, macOS, Linux", category: "MultimediaApplication",
    description: "A free, open-source skill for AI agents that turns a written skit into a lip-synced cartoon reel." },
];

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE}/#profile`,
      url: `${SITE}/`,
      name: "Somesh Thakur",
      mainEntity: author,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: "Somesh Thakur",
      publisher: author,
    },
    {
      "@type": "Person",
      "@id": PERSON,
      name: "Somesh Thakur",
      alternateName: ["Somesh Sanjay Thakur", "Mark60a2"],
      givenName: "Somesh",
      familyName: "Thakur",
      description: bio,
      jobTitle: "Game developer",
      url: `${SITE}/`,
      image: `${SITE}/pfp.webp`,
      email: "mailto:someshrthakur@gmail.com",
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "SRM Institute of Science and Technology, Kattankulathur",
        url: "https://www.srmist.edu.in/",
      },
      knowsAbout: [
        "Game development", "Unity", "C#", "Rollback netcode", "WebRTC", "three.js",
        "Direct3D 11", "HLSL shaders", "C++", "Rust", "TypeScript", "React",
      ],
      sameAs: [
        "https://github.com/Somesh-Thakur",
        "https://www.linkedin.com/in/somesh-thakur-30r07/",
        "https://mark60a2.itch.io",
        "https://www.youtube.com/@Mark60a2",
        "https://instagram.com/mark60a2",
        "https://instagram.com/itz__somesh_thakur",
      ],
    },
    ...projects.map((p) => ({
      "@type": p.type,
      name: p.name,
      url: p.url,
      description: p.description,
      author,
      ...(p.date ? { datePublished: p.date } : {}),
      ...(p.type === "VideoGame" ? { gamePlatform: p.os } : { operatingSystem: p.os, applicationCategory: p.category }),
      ...(p.type === "SoftwareApplication" ? { offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } } : {}),
    })),
  ],
};
