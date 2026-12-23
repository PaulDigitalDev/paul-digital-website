// Apps shown in the homepage showcase (AppShowcase.astro). Only apps that are on Google Play.
// Apps with a page on this site link to it; the others link to their Google Play listing.
import { apps } from "./apps";

export const PLAY_DEVELOPER_URL = "https://play.google.com/store/apps/dev?id=7949073170466838031";

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;

export interface ShowcaseApp {
  name: string;
  category: string;
  blurb: string;
  icon: string;
  href: string;
  external: boolean;
  /** Card background colour behind the icon. */
  tint: string;
}

const site = (slug: keyof typeof apps, category: string, blurb: string, tint: string): ShowcaseApp => {
  const app = apps[slug];
  return { name: app.name, category, blurb, icon: app.icon ?? "/paul-digital-logo.png", href: `/apps/${app.slug}/`, external: false, tint };
};

export const showcaseApps: ShowcaseApp[] = [
  {
    name: "Anime Depth Clock Wallpapers",
    category: "Wallpapers",
    blurb: "Original anime live wallpapers with the clock behind the character, 3D tilt and sakura petals.",
    icon: "/apps/anime-depth-icon.png",
    href: play("com.pauldigital.anime.depth.clock.wallpapers"),
    external: true,
    tint: "#5a1e6e",
  },
  {
    name: "Depthly: Live Clock Wallpapers",
    category: "Wallpapers",
    blurb: "A live clock behind the subject of your wallpaper, or make your own from any photo.",
    icon: "/apps/depthly-icon.png",
    href: play("com.pauldigital.live.clock.wallpapers"),
    external: true,
    tint: "#7a3a8c",
  },
  {
    name: "Tonal Widgets: Material You",
    category: "Widgets",
    blurb: "Soft Material You widgets that follow your wallpaper colours.",
    icon: "/apps/tonal-widgets-icon.png",
    href: play("com.pauldigital.widgets.material.you"),
    external: true,
    tint: "#3b3470",
  },
  {
    name: "Anything Widgets: Dot Widgets",
    category: "Widgets",
    blurb: "Dot-matrix clocks, weather, battery and more for a clean home screen.",
    icon: "/apps/anything-widgets-icon.png",
    href: play("com.pauldigital.nothing.widgets"),
    external: true,
    tint: "#2a2a2e",
  },
  {
    name: "Widgets: Aesthetic & Minimal",
    category: "Widgets",
    blurb: "Hundreds of aesthetic widget styles for clocks, photos, notes and more.",
    icon: "/apps/aesthetic-widgets-icon.png",
    href: play("com.pauldigital.aesthetic.minimal.widget.theme"),
    external: true,
    tint: "#4b34c4",
  },
  {
    name: "Lumio Launcher: Home Screen",
    category: "Launcher",
    blurb: "A fast, clean home screen that works with any icon pack. Free, no ads.",
    icon: "/apps/lumio-launcher-icon.png",
    href: play("com.pauldigital.launcher.lumio"),
    external: true,
    tint: "#6a4cf0",
  },
  site("image-to-pdf-converter", "PDF", "Turn photos and images into PDF files, offline.", "#d84a3a"),
  site("word-to-pdf-converter", "PDF", "Convert Word documents to PDF on your phone.", "#2f5fd0"),
  site("receipt-scanner", "Finance", "Scan receipts and keep expense records ready for tax time.", "#1f8a5b"),
  site("compress-image-size", "Photos", "Shrink photos to an exact KB size for forms and uploads.", "#e0782b"),
  site("photo-exif-editor", "Photos", "View and edit photo GPS location, date and metadata.", "#3a7bd5"),
  site("wav-to-mp3-converter", "Audio", "Convert WAV recordings to small MP3 files.", "#8a3fd1"),
  site("wifi-analyzer-scanner", "Network", "Check WiFi signal, channels and nearby networks.", "#0f8fa8"),
];

export const showcaseCategories = [
  {
    name: "Personalisation",
    desc: "Live clock wallpapers, home screen widgets and a launcher.",
    count: "5 apps",
    href: "#apps-collection",
    external: false,
  },
  {
    name: "PDF & documents",
    desc: "Image to PDF, Word to PDF and receipt scanning.",
    count: "3 apps",
    href: "/apps/",
    external: false,
  },
  {
    name: "Photos & audio",
    desc: "Compress photos, edit EXIF data and convert audio.",
    count: "3 apps",
    href: "/apps/",
    external: false,
  },
  {
    name: "Free web tools",
    desc: "Image, PDF, text and calculator tools that run in your browser.",
    count: "No sign-up",
    href: "/tools/",
    external: false,
  },
];
