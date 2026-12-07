export interface ServiceItem {
  id: string;
  slug: string;
  category: "CCTV Systems" | "Home Theatre" | "Attendance & Security";
  categorySlug: "cctv-systems" | "home-theatre" | "attendance-security";
  name: string;
  shortDescription: string;
  detailedDescription: string;
  image: string;
  heroImage: string;
  badge: string;
  features: string[];
  benefits: string[];
  specifications: { label: string; value: string }[];
  faqs: { question: string; answer: string }[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "cctv-4ch-systems",
    slug: "cctv-4ch-systems",
    category: "CCTV Systems",
    categorySlug: "cctv-systems",
    name: "4-Channel CCTV Systems",
    shortDescription:
      "Complete 4-channel CCTV camera packages with HD DVR/NVR recording, crisp night vision, mobile phone live viewing, and neat concealed installation.",
    detailedDescription:
      "At WinTech, our 4-Channel CCTV Systems are the complete security solution for modern homes, retail shops, offices, and showrooms. Every package comes pre-engineered with four high-definition indoor/outdoor cameras, a dedicated 4-channel recorder, surveillance-grade hard drive storage, shielded cabling, and instant smartphone remote monitoring.",
    image: "/images/products/cctv-4ch-kit-v2.jpg",
    heroImage: "/images/products/cctv-4ch-kit-v2.jpg",
    badge: "Most Popular",
    features: [
      "4 High-Definition Cameras (Indoor Dome + Outdoor Bullet combination)",
      "4-Channel H.265+ DVR / NVR with extended recording duration",
      "Crystal-clear IR & Full-Color Night Vision up to 30m",
      "Instant live playback and motion alerts on Android & iOS phones",
      "Weather-resistant IP67 outdoor camera housing for monsoon protection",
      "Complete installation with surge-protected power supply & neat cabling",
    ],
    benefits: [
      "Complete 24/7 entry, perimeter, and indoor activity visibility",
      "All-in-one turnkey kit with zero hidden installation charges",
      "Monitor shops, homes, and offices remotely while travelling",
      "Low power consumption & expandable storage up to 6TB",
    ],
    specifications: [
      { label: "Package Capacity", value: "4 Channels (2MP Full HD / 5MP / 4K Options)" },
      { label: "Night Vision", value: "30m Smart IR & ColorVu Starlight" },
      { label: "Mobile Viewing", value: "iOS & Android Live App (Zero Monthly Fee)" },
      { label: "Recording Compression", value: "H.265+ High-Efficiency Storage" },
      { label: "Warranty", value: "2 Years Official Manufacturer Replacement Warranty" },
    ],
    faqs: [
      {
        question: "What is included in a standard 4-Channel CCTV package?",
        answer:
          "A standard WinTech 4-Channel kit includes 4 HD/IP cameras, 1 four-channel DVR/NVR, 500GB or 1TB surveillance HDD, BNC/RJ45 connectors, 4-channel SMPS power unit, cables, and complete fitting.",
      },
      {
        question: "Can I watch the 4 cameras live from my mobile phone?",
        answer:
          "Yes, we configure the mobile app on your smartphone before handover so you can check live views and recorded playback anytime from anywhere.",
      },
    ],
  },
  {
    id: "cctv-installation",
    slug: "cctv-installation",
    category: "CCTV Systems",
    categorySlug: "cctv-systems",
    name: "HD & 4K IP Surveillance",
    shortDescription:
      "Multi-camera 8CH, 16CH, and 32CH 4K Ultra HD surveillance, AI human/vehicle alerts, color night vision, and centralized monitoring.",
    detailedDescription:
      "Upgrade commercial complexes, warehouses, apartments, and villas with WinTech's scalable HD & 4K IP surveillance architecture. Using ColorVu night-color sensors, auto-tracking PTZ optics, and smart motion zones, we eliminate blind spots while maintaining tidy architectural cable routing.",
    image: "/images/services/service-cctv.jpg",
    heroImage: "/images/services/service-cctv.jpg",
    badge: "4K Surveillance",
    features: [
      "4K Ultra HD & 5MP Starlight full-color night vision cameras",
      "AI human and vehicle detection reducing false wind/rain alerts",
      "Scalable 8-Channel, 16-Channel & 32-Channel PoE NVR systems",
      "Audio-enabled cameras with built-in microphones",
      "Dedicated rack dressing & UPS backup integration",
      "IP67 weatherproofing & IK10 vandal-resistant metal casings",
    ],
    benefits: [
      "Sharp facial and license-plate detail both day and night",
      "Fast timeline playback filters events in seconds",
      "Protects commercial inventory, parking zones, and perimeters",
      "Prompt local technical support and periodic maintenance",
    ],
    specifications: [
      { label: "Resolution Options", value: "2MP Full HD, 5MP Super HD, 8MP 4K UHD" },
      { label: "Night Vision Range", value: "30m to 150m IR & ColorVu Starlight" },
      { label: "Channels Supported", value: "4CH / 8CH / 16CH / 32CH Systems" },
      { label: "Network Standard", value: "PoE (Power over Ethernet) & Hybrid" },
      { label: "Warranty", value: "2 Years Comprehensive Warranty" },
    ],
    faqs: [
      {
        question: "Do your cameras record in full color at night?",
        answer:
          "Yes, our ColorVu and Starlight models capture clear full-color footage even in very low light conditions.",
      },
    ],
  },
  {
    id: "home-theatre-packages",
    slug: "home-theatre-packages",
    category: "Home Theatre",
    categorySlug: "home-theatre",
    name: "Home Theatre Packages",
    shortDescription:
      "Turnkey 5.1 & 7.1 Dolby Atmos home cinema packages featuring floorstanding speakers, AV receivers, 4K laser projectors & acoustic room calibration.",
    detailedDescription:
      "Bring the magic of commercial cinema halls directly into your living room or dedicated villa mini-theatre with WinTech's custom Home Theatre Packages. From compact 5.1 living-room setups to breathtaking 7.1.2 Dolby Atmos rooms with motorized 4K projection screens and hidden speaker wiring, we calibrate every speaker for crystal-clear dialogue and deep theatre bass.",
    image: "/images/services/service-home-theatre-v2.jpg",
    heroImage: "/images/services/service-home-theatre-v2.jpg",
    badge: "Cinema Audio",
    features: [
      "Curated 5.1, 7.1 & Dolby Atmos surround sound speaker packages",
      "4K HDR AV Receivers with HDMI eARC, Bluetooth & Wi-Fi streaming",
      "High-lumen 4K UHD projectors paired with motorized cinema screens",
      "In-wall & ceiling recessed speakers for minimalist luxury interiors",
      "Acoustic room positioning, bass calibration & concealed HDMI cabling",
      "Single-remote and smartphone scene operation for movie nights",
    ],
    benefits: [
      "Theatre-grade 3D immersive audio engineered for your room size",
      "Complete wiring hidden cleanly inside walls and false ceilings",
      "Ready-to-play demo calibration before final handover",
      "Tailored packages matching budget living spaces and dedicated halls",
    ],
    specifications: [
      { label: "Audio Formats", value: "5.1 / 7.1 / Dolby Atmos & DTS:X Surround" },
      { label: "Visual Display", value: "100\" to 150\" 4K Laser Projector & Screen Options" },
      { label: "Subwoofer Output", value: "Active Down-Firing 150W - 400W Deep Bass" },
      { label: "Connectivity", value: "HDMI 2.1 4K/120Hz, Optical, Bluetooth, Wi-Fi" },
      { label: "Installation", value: "Custom Acoustic Calibration & Concealed Wiring" },
    ],
    faqs: [
      {
        question: "Can a Home Theatre package be installed in an existing living room?",
        answer:
          "Yes! We design both compact architectural soundbar/satellite 5.1 living-room packages and dedicated acoustic home cinema rooms.",
      },
      {
        question: "Do you handle the wiring, projector mount, and speaker tuning?",
        answer:
          "Yes, WinTech delivers a complete turnkey installation including oxygen-free speaker cabling, ceiling mounts, receiver setup, and room acoustic calibration.",
      },
    ],
  },
  {
    id: "biometric-attendance-machines",
    slug: "biometric-attendance-machines",
    category: "Attendance & Security",
    categorySlug: "attendance-security",
    name: "Attendance & Punching Machines",
    shortDescription:
      "Fast biometric fingerprint punching machines, AI face recognition attendance markers, RFID card readers & Excel/payroll attendance software integration.",
    detailedDescription:
      "Streamline employee time-tracking across offices, shops, clinics, schools, and factories with WinTech's Attendance & Punching Machines. We install reliable fingerprint, touchless 3D facial recognition, and RFID card punching terminals connected seamlessly to attendance reporting software with direct Excel and payroll export.",
    image: "/images/services/service-attendance-v2.jpg",
    heroImage: "/images/services/service-attendance-v2.jpg",
    badge: "Workforce Tech",
    features: [
      "Touchless AI face recognition punching in under 0.3 seconds",
      "High-accuracy optical & SilkID fingerprint attendance scanners",
      "RFID proximity card & PIN backup authentication modes",
      "Multi-shift, late-coming, overtime & leave attendance reports",
      "Wi-Fi, LAN & USB pendrive data download options",
      "Optional internal battery backup for uninterrupted shift logging",
    ],
    benefits: [
      "Eliminates manual register errors and proxy buddy-punching",
      "Instant monthly attendance and overtime sheets in one click",
      "Can double as a door lock controller for restricted staff zones",
      "Easy staff onboarding with full desktop software training included",
    ],
    specifications: [
      { label: "Verification Modes", value: "Face Recognition, Fingerprint, RFID Card, PIN" },
      { label: "User Capacity", value: "1,000 to 10,000 Employee Profiles" },
      { label: "Log Storage", value: "100,000+ Attendance Punch Records" },
      { label: "Connectivity", value: "TCP/IP LAN, Wi-Fi, USB Flash Drive" },
      { label: "Report Export", value: "Excel, CSV & Direct Payroll Software Sync" },
    ],
    faqs: [
      {
        question: "Can I download monthly employee attendance reports to Excel?",
        answer:
          "Yes, every punching machine includes desktop attendance software allowing you to generate daily, weekly, and monthly Excel reports with in/out times and overtime hours.",
      },
      {
        question: "Does it work without constant internet?",
        answer:
          "Yes, punching machines store up to 100,000+ logs internally and connect via local Wi-Fi, LAN cable, or a simple USB pendrive.",
      },
    ],
  },
  {
    id: "intercom-systems",
    slug: "intercom-systems",
    category: "Attendance & Security",
    categorySlug: "attendance-security",
    name: "Video Door Phones & Intercom",
    shortDescription:
      "HD touchscreen video door phones and apartment intercom systems with crisp night vision and remote door-lock release.",
    detailedDescription:
      "Verify visitors clearly before opening your door with WinTech's Video Door Phones and Intercom solutions. Designed for private homes, villas, and commercial offices, our sleek wall monitors pair wide-angle outdoor bell cameras with clear two-way audio and electric door unlock control.",
    image: "/images/services/service-intercom.jpg",
    heroImage: "/images/services/service-intercom.jpg",
    badge: "Smart Entry",
    features: [
      "7-inch touchscreen indoor color monitors",
      "Wide-angle 1080p outdoor bell camera with IR night vision",
      "Two-way echo-free voice communication",
      "Auto snapshot recording of visitors",
      "Supports electric door lock release",
    ],
    benefits: [
      "Never open your front door blindly to unknown visitors",
      "Clean modern aesthetic suited for residential entrances",
      "Simple plug-and-play operation for children and elders",
    ],
    specifications: [
      { label: "Indoor Monitor", value: "7-Inch Color IPS Screen" },
      { label: "Camera Angle", value: "129° Wide Field of View" },
      { label: "Unlocking Support", value: "Electric Strike & Electromagnetic Locks" },
      { label: "Wiring Standard", value: "IP PoE / 4-Core Shielded Cable" },
      { label: "Warranty", value: "2 Years Official Warranty" },
    ],
    faqs: [
      {
        question: "Can I add an electric lock to my existing main door or gate?",
        answer:
          "Yes, we supply compatible electromagnetic and rim locks that unlock with one button from the indoor video screen.",
      },
    ],
  },
  {
    id: "electronic-security",
    slug: "electronic-security",
    category: "Attendance & Security",
    categorySlug: "attendance-security",
    name: "Door Access & Alarm Security",
    shortDescription:
      "Glass door EM locks, keycard access control, shop shutter alarms, motion sensors, and GSM/4G intrusion alert panels.",
    detailedDescription:
      "Secure offices, jewellery stores, server rooms, and residential bungalows against break-ins with WinTech's intrusion alarm and electronic access systems. Our solutions pair electromagnetic door locks and shutter sensors with loud sirens and instant phone dialer alerts.",
    image: "/images/services/service-alarm.jpg",
    heroImage: "/images/services/service-alarm.jpg",
    badge: "Intruder Defense",
    features: [
      "600lbs electromagnetic locks for frameless glass & wooden doors",
      "Motion detectors, door magnetic contacts & rolling-shutter sensors",
      "Loud deterrence siren + automatic GSM phone call/SMS alerts",
      "Push-button exit switch & RFID card/PIN entry",
      "Built-in 12V battery backup for power failures",
    ],
    benefits: [
      "Instant siren & phone alert the moment unauthorized entry occurs",
      "Prevents walk-in access to sensitive office cabins and stores",
      "Reliable protection after closing hours and during holidays",
    ],
    specifications: [
      { label: "Lock Holding Force", value: "600 lbs Heavy-Duty Magnetic Lock" },
      { label: "Alert Dialer", value: "4G / GSM Phone Call & App Alert" },
      { label: "Sensors Supported", value: "PIR Motion, Shutter, Door & Glass Break" },
      { label: "Battery Backup", value: "Up to 24-48 Hours Standby" },
      { label: "Warranty", value: "1-2 Years Comprehensive Warranty" },
    ],
    faqs: [
      {
        question: "Do shutter alarms alert my phone if opened after shop hours?",
        answer:
          "Yes, when armed, the GSM alarm immediately triggers a loud siren and calls or texts up to 6 registered owner phone numbers.",
      },
    ],
  },
];
