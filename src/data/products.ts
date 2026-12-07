export interface ProductItem {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  brand: string;
  shortDescription: string;
  image: string;
  badge?: string;
  specifications: { label: string; value: string }[];
  features: string[];
}

export const productCategories = [
  { name: "All Products", slug: "all" },
  { name: "4-Channel CCTV Systems", slug: "4ch-cctv-systems" },
  { name: "Home Theatre Packages", slug: "home-theatre-packages" },
  { name: "Attendance & Punching", slug: "attendance-machines" },
  { name: "CCTV Cameras & NVRs", slug: "cctv-cameras" },
  { name: "Intercom & Access", slug: "intercom-access" },
];

export const productsData: ProductItem[] = [
  {
    id: "cctv-4ch-complete-kit",
    name: "WinTech 4-Channel HD CCTV Complete Package",
    category: "4-Channel CCTV Systems",
    categorySlug: "4ch-cctv-systems",
    brand: "Hikvision / CP PLUS",
    badge: "Top Seller",
    shortDescription:
      "Ready-to-install 4-channel CCTV security kit with 2 indoor domes, 2 weatherproof bullet cameras, 4CH DVR recorder, HDD, and mobile app setup.",
    image: "/images/products/cctv-4ch-kit-v2.jpg",
    specifications: [
      { label: "Channel Capacity", value: "4 Channels (2MP Full HD / 5MP Option)" },
      { label: "Cameras Included", value: "2x Outdoor Bullet + 2x Indoor Dome" },
      { label: "Night Vision", value: "30m Smart IR / ColorVu Night Vision" },
      { label: "Storage", value: "500GB / 1TB Surveillance HDD Supported" },
      { label: "Mobile Viewing", value: "Hik-Connect / gCMOB Live Smartphone App" },
    ],
    features: [
      "Complete 4-camera turnkey box package",
      "Weatherproof IP67 outdoor casings",
      "Motion detection mobile notifications",
      "HDMI & VGA monitor outputs included",
    ],
  },
  {
    id: "home-theatre-dolby-512",
    name: "5.1.2 Dolby Atmos Cinema Speaker Package",
    category: "Home Theatre Packages",
    categorySlug: "home-theatre-packages",
    brand: "WinTech Audio",
    badge: "Cinema Package",
    shortDescription:
      "Complete home theatre package including twin matte tower speakers, center dialogue channel, powered subwoofer, and 4K Dolby Atmos AV receiver.",
    image: "/images/products/home-theatre-kit-v2.jpg",
    specifications: [
      { label: "Channel Configuration", value: "5.1 / 5.1.2 Dolby Atmos Surround" },
      { label: "AV Amplifier", value: "4K HDR HDMI eARC + Bluetooth + Wi-Fi" },
      { label: "Speaker Power", value: "850W Total Peak Theatre Output" },
      { label: "Subwoofer", value: "10-Inch Active Powered Bass Cube" },
      { label: "Room Coverage", value: "180 sq.ft to 450 sq.ft Rooms" },
    ],
    features: [
      "Deep cinema bass with crisp voice clarity",
      "Wireless Bluetooth & AirPlay music streaming",
      "Concealed wall speaker wiring & setup",
      "On-site acoustic calibration by engineers",
    ],
  },
  {
    id: "attendance-face-finger-pro",
    name: "Biometric Face & Fingerprint Punching Machine",
    category: "Attendance & Punching",
    categorySlug: "attendance-machines",
    brand: "eSSL Security",
    badge: "Office Essential",
    shortDescription:
      "Touchless 3D facial recognition and fingerprint attendance marker with RFID card support, Wi-Fi/USB connectivity, and automated Excel payroll export.",
    image: "/images/services/service-attendance-v2.jpg",
    specifications: [
      { label: "Identification Modes", value: "Face, Fingerprint, RFID Card & PIN" },
      { label: "Face / Finger Capacity", value: "1,500 Faces / 3,000 Fingerprints" },
      { label: "Transaction Memory", value: "100,000 Punch Logs" },
      { label: "Verification Speed", value: "Less than 0.3 seconds" },
      { label: "Connectivity", value: "TCP/IP LAN, Wi-Fi & USB Flash Drive" },
    ],
    features: [
      "No-proxy accurate staff time tracking",
      "1-click Excel monthly attendance reports",
      "Optional electric door access unlock relay",
      "Built-in backup battery option available",
    ],
  },
  {
    id: "cctv-hik-4k-colorvu",
    name: "Hikvision 8MP 4K ColorVu Turret Camera",
    category: "CCTV Cameras & NVRs",
    categorySlug: "cctv-cameras",
    brand: "Hikvision",
    badge: "4K Night Color",
    shortDescription:
      "24/7 vivid full-color imaging even in pitch darkness with 4K Ultra HD clarity, smart human/vehicle filtering, and integrated microphone.",
    image: "/images/products/hikvision-turret.jpg",
    specifications: [
      { label: "Resolution", value: "8 Megapixel 4K Ultra HD (3840 × 2160)" },
      { label: "Night Vision", value: "Full-Color ColorVu up to 40m" },
      { label: "Protection Rating", value: "IP67 Weatherproof Metal Body" },
      { label: "Built-In Audio", value: "Noise-Filtering Omnidirectional Mic" },
      { label: "Smart Alert", value: "AcuSense Human & Vehicle Detection" },
    ],
    features: [
      "Zero black-and-white grain in night mode",
      "H.265+ high-efficiency video storage",
      "Supports PoE single-cable power",
      "Crystal-clear license plate detail",
    ],
  },
  {
    id: "home-theatre-lounge-projector",
    name: "Luxury 7.1 Villa Cinema & 4K Projector Suite",
    category: "Home Theatre Packages",
    categorySlug: "home-theatre-packages",
    brand: "WinTech Cinema",
    badge: "Custom Setup",
    shortDescription:
      "Custom villa cinema solution featuring a 120-inch motorized screen, high-lumen 4K projector, 7.1 surround speakers, and acoustic paneling.",
    image: "/images/services/service-home-theatre-v2.jpg",
    specifications: [
      { label: "Projection Screen", value: "120-Inch Motorized ALR / Matte White" },
      { label: "Projector Resolution", value: "True 4K UHD HDR10+ Laser Light Source" },
      { label: "Surround Configuration", value: "7.1 Channel Recessed & Floorstanding" },
      { label: "Acoustic Package", value: "Custom Wall Slats & Bass Trap Guidance" },
      { label: "Control", value: "Universal Smart Remote & App Control" },
    ],
    features: [
      "Dedicated cinema hall turnkey execution",
      "Hidden ceiling projector lift/mount options",
      "Multi-source Netflix, Apple TV & PS5 ready",
      "Complete room lighting integration",
    ],
  },
  {
    id: "nvr-hik-8ch-4k",
    name: "Hikvision 8CH / 16CH 4K AI NVR Recorder",
    category: "CCTV Cameras & NVRs",
    categorySlug: "cctv-cameras",
    brand: "Hikvision",
    badge: "Commercial Grade",
    shortDescription:
      "High-throughput PoE network video recorder supporting up to 8 or 16 ultra-HD IP cameras with smart timeline motion search.",
    image: "/images/products/hikvision-nvr.jpg",
    specifications: [
      { label: "Supported Channels", value: "8CH / 16CH / 32CH PoE IP Options" },
      { label: "Max Camera Resolution", value: "Up to 12MP / 4K Recording" },
      { label: "SATA Drive Support", value: "Dual SATA Bays up to 20TB Total" },
      { label: "Video Outputs", value: "4K HDMI + VGA Simultaneous Display" },
      { label: "Compression", value: "H.265+ / H.265 Smart Codec" },
    ],
    features: [
      "Plug-and-play PoE ports built in",
      "Instant target event playback filter",
      "Encrypted cloud P2P mobile access",
      "Supports third-party ONVIF cameras",
    ],
  },
  {
    id: "attendance-fingerprint-compact",
    name: "Compact Office Fingerprint & RFID Attendance Terminal",
    category: "Attendance & Punching",
    categorySlug: "attendance-machines",
    brand: "eSSL Security",
    badge: "Best Value",
    shortDescription:
      "Budget-friendly wall-mounted fingerprint punching machine built for shops, retail showrooms, clinics, and SME offices.",
    image: "/images/services/service-access.jpg",
    specifications: [
      { label: "Fingerprint Capacity", value: "2,000 Fingerprints + 2,000 Cards" },
      { label: "Log Storage", value: "80,000 Transaction Logs" },
      { label: "Verification Speed", value: "< 0.5 Seconds SilkID Optical" },
      { label: "Data Transfer", value: "LAN / USB Pendrive / Optional Wi-Fi" },
      { label: "Software Included", value: "Desktop Time & Payroll Excel Utility" },
    ],
    features: [
      "Rugged scratch-proof optical scanner",
      "Voice confirmation for valid punches",
      "Supports shift timings & late rules",
      "Fast 1-hour installation & training",
    ],
  },
  {
    id: "cctv-dahua-ptz-intercom",
    name: "Dahua 5MP Starlight PTZ & IP Door Intercom Kit",
    category: "Intercom & Access",
    categorySlug: "intercom-access",
    brand: "Dahua Technology",
    badge: "Enterprise",
    shortDescription:
      "360° pan-tilt-zoom perimeter camera and smart 7-inch IP touchscreen video door phone with electric door unlock relay.",
    image: "/images/products/dahua-ptz.jpg",
    specifications: [
      { label: "PTZ Optical Zoom", value: "25x Optical Zoom + 150m Night IR" },
      { label: "Intercom Display", value: "7-Inch Color IPS Indoor Screen" },
      { label: "Door Unlocking", value: "Electric & Magnetic Door Lock Ready" },
      { label: "Weather Rating", value: "IP67 Outdoor Protected" },
      { label: "Mobile Integration", value: "Smartphone Alert & Remote View" },
    ],
    features: [
      "360° auto-tracking perimeter coverage",
      "Talk & unlock main doors from mobile app",
      "Two-way clear noise-cancelled audio",
      "2 Years Official OEM Warranty",
    ],
  },
];
