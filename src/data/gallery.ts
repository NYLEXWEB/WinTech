export interface GalleryItem {
  id: string;
  title: string;
  category: "cctv" | "home-theatre" | "attendance" | "security";
  categoryLabel: string;
  image: string;
  location: string;
  description: string;
}

export const galleryCategories = [
  { label: "All Showcases", category: "all" },
  { label: "CCTV Systems", category: "cctv" },
  { label: "Home Theatre Packages", category: "home-theatre" },
  { label: "Punching Machines", category: "attendance" },
  { label: "Intercom & Alarms", category: "security" },
];

export const galleryData: GalleryItem[] = [
  {
    id: "gal-1",
    title: "5.1.2 Architectural Home Theatre Room",
    category: "home-theatre",
    categoryLabel: "Home Theatre Package",
    image: "/images/services/service-home-theatre-v2.jpg",
    location: "Private Residence Lounge",
    description:
      "Custom walnut wood-slat acoustic walls paired with matte black surround towers, concealed wiring, and recessed warm ambient cinema lighting.",
  },
  {
    id: "gal-2",
    title: "4-Channel HD CCTV System Bundle",
    category: "cctv",
    categoryLabel: "4-Channel CCTV",
    image: "/images/products/cctv-4ch-kit-v2.jpg",
    location: "Shop & Home Security Package",
    description:
      "Complete 4-channel DVR/NVR unit with four high-definition dome and bullet cameras pre-configured for live smartphone viewing.",
  },
  {
    id: "gal-3",
    title: "Touchless Face & Fingerprint Punching Machine",
    category: "attendance",
    categoryLabel: "Attendance Marker",
    image: "/images/services/service-attendance-v2.jpg",
    location: "Corporate Office Entrance",
    description:
      "Minimalist smoked-glass biometric facial & fingerprint punching terminal mounted neatly alongside an office entry door.",
  },
  {
    id: "gal-4",
    title: "Dolby Atmos Tower Speakers & AV Receiver",
    category: "home-theatre",
    categoryLabel: "Home Theatre Package",
    image: "/images/products/home-theatre-kit-v2.jpg",
    location: "Studio Audio Configuration",
    description:
      "Matched twin floorstanding towers, dialogue center channel, active subwoofer cube, and 4K AV amplifier tuned for cinema playback.",
  },
  {
    id: "gal-5",
    title: "4K ColorVu Perimeter CCTV Array",
    category: "cctv",
    categoryLabel: "CCTV Installation",
    image: "/images/services/service-cctv.jpg",
    location: "Commercial Facade",
    description:
      "Exterior weatherproof bullet surveillance camera mounted cleanly on concrete cladding for vivid night-color video capture.",
  },
  {
    id: "gal-6",
    title: "Biometric Office Access & Speedgate Lobby",
    category: "attendance",
    categoryLabel: "Attendance & Access",
    image: "/images/services/service-access.jpg",
    location: "Tech Hub Lobby",
    description:
      "High-throughput employee punching and optical flap barrier lane integrated with automated monthly payroll reporting.",
  },
  {
    id: "gal-7",
    title: "8MP ColorVu Turret Indoor/Veranda CCTV",
    category: "cctv",
    categoryLabel: "CCTV Camera",
    image: "/images/products/hikvision-turret.jpg",
    location: "Showroom Security",
    description:
      "Low-profile dome turret camera with built-in microphone and smart motion alert detection.",
  },
  {
    id: "gal-8",
    title: "Smart Villa Living Cinema & Control",
    category: "home-theatre",
    categoryLabel: "Home Theatre",
    image: "/images/hero/hero-bg.jpg",
    location: "Luxury Penthouse",
    description:
      "Open-plan living room entertainment installation integrating surround sound, blackout shades, and twilight dimming scenes.",
  },
  {
    id: "gal-9",
    title: "Touchscreen Video Door Phone Entry",
    category: "security",
    categoryLabel: "Intercom & Security",
    image: "/images/services/service-intercom.jpg",
    location: "Modern Residence Entry",
    description:
      "Wide-angle 1080p door bell camera and smart lock release unit blended effortlessly into contemporary stone wall framing.",
  },
  {
    id: "gal-10",
    title: "Commercial Multi-Camera NVR Setup",
    category: "cctv",
    categoryLabel: "CCTV Installation",
    image: "/images/projects/project-commercial.jpg",
    location: "Business Complex",
    description:
      "Continuous high-resolution recording array covering entrances, parking bays, and retail corridors.",
  },
];
