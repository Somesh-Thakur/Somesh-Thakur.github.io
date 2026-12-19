export const socials = [
  { id: "email", label: "Email", handle: "someshrthakur@gmail.com", href: "mailto:someshrthakur@gmail.com", icon: "envelope" },
  { id: "insta-games", label: "Instagram (games)", handle: "@mark60a2", href: "https://instagram.com/mark60a2", icon: "camera" },
  { id: "insta-me", label: "Instagram (me)", handle: "@itz__somesh_thakur", href: "https://instagram.com/itz__somesh_thakur", icon: "camera" },
  { id: "linkedin", label: "LinkedIn", handle: "somesh-thakur-30r07", href: "https://www.linkedin.com/in/somesh-thakur-30r07/", icon: "briefcase" },
  { id: "github", label: "GitHub", handle: "Somesh-Thakur", href: "https://github.com/Somesh-Thakur", icon: "brackets" },
  { id: "itch", label: "itch.io", handle: "mark60a2", href: "https://mark60a2.itch.io", icon: "gamepad" },
  { id: "youtube", label: "YouTube", handle: "@Mark60a2", href: "https://www.youtube.com/@Mark60a2", icon: "play" },
  { id: "discord", label: "Discord", handle: "Join the server", href: "https://discord.gg/MtxrzAR8nu", icon: "bubble" },
] as const;

export const games = [
  {
    id: "blood-oath",
    title: "Blood Oath",
    line: "A brutal fighting game for game night. Everyone's phone becomes their controller.",
    tags: ["Fighting", "Local multiplayer", "Browser"],
    href: "https://mark60a2.itch.io/blood-oath",
    uploadId: 20277447,
    shots: ["/games/blood-oath-1.jpg", "/games/blood-oath-2.jpg"],
    clip: { src: "/work/blood-oath-loop.mp4", poster: "/work/blood-oath-poster.jpg" },
    made: "Solo project. Released on itch.io on 4 Nov 2026.",
    playLabel: "Insert coin: fight here",
    playNote: "grab your friends' phones first, they're the controllers",
    built:
      "Online fights use rollback netcode over WebRTC: each side predicts the other's inputs and rewinds up to 10 frames when it guesses wrong, so a match between India and the USA still feels local.",
    caseStudy: "/work/blood-oath/",
  },
  {
    id: "boomtown",
    title: "Boomtown Tycoon",
    line: "An Indian board game: buy cities from Patna to Mumbai and outplay your friends.",
    tags: ["Strategy", "Board game", "Browser"],
    href: "https://mark60a2.itch.io/boomtown-tycoon",
    uploadId: 20365245,
    shots: ["/games/boomtown-1.jpg", "/games/boomtown-2.jpg"],
    clip: null,
    made: "Solo project. Released on itch.io on 7 Nov 2026.",
    playLabel: "Roll the dice: play here",
    playNote: "it's multiplayer, so bring friends",
    built: null,
    caseStudy: null,
  },
] as const;

/** Smaller projects, kept to one line each. Everything else is on GitHub. */
export const moreProjects = [
  {
    title: "Hopover",
    what: "A developer CLI that spots breaking changes in dependency upgrades, lets a coding agent apply the fixes, and runs your tests to verify them.",
    href: "https://github.com/Somesh-Thakur/hopover",
  },
  {
    title: "TabDeck",
    what: "Turns an old Android tablet into a touch control panel and low-latency second screen for a Windows PC, over one USB cable.",
    href: "https://github.com/Somesh-Thakur/TabDeck",
  },
  {
    title: "GitPulse",
    what: "Explore any GitHub profile with a real 52-week contribution heatmap. Plain JavaScript, no dependencies.",
    href: "https://somesh-thakur.github.io/GitPulse/",
  },
  {
    title: "Tactical Armory",
    what: "A game-style store with rarity-tiered drops and a drag-and-drop loadout cart capped at 40 kg.",
    href: "https://github.com/Somesh-Thakur/Ecommerse-Website-Gaming-Theme",
  },
  {
    title: "Pro Invoice Gen",
    what: "An offline invoice maker with an Excel-backed database and updates that install themselves.",
    href: "https://github.com/Somesh-Thakur/Pro-Invoice-Gen",
  },
];
