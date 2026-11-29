export interface ServiceItem {
  id: string;
  slug: string;
  category: "Security Systems" | "Automation Solutions" | "Solar Energy";
  categorySlug: "security-systems" | "automation-solutions" | "solar-energy";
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
    id: "cctv-installation",
    slug: "cctv-installation",
    category: "Security Systems",
    categorySlug: "security-systems",
    name: "CCTV Camera Installation",
    shortDescription:
      "Enterprise-grade 4K Ultra HD surveillance, AI motion detection, starlight color night vision & remote smartphone monitoring for residential and commercial spaces.",
    detailedDescription:
      "At D Technologies, our CCTV camera installations provide 360-degree security coverage engineered for modern residential estates, commercial facilities, and industrial complexes. Utilizing cutting-edge 4K optics, starlight color night vision, active deterrence sirens, and intelligent AI human/vehicle classification, we safeguard your premises with zero blind spots and seamless cloud connectivity.",
    image: "/images/services/service-cctv.jpg",
    heroImage: "/images/services/service-cctv.jpg",
    badge: "Core Security",
    features: [
      "4K Ultra HD & 5MP Starlight Color Night Vision sensors",
      "AI Deep Learning for Human & Vehicle discrimination",
      "H.265+ Compression for ultra-long storage duration",
      "PTZ (Pan-Tilt-Zoom) with 25x-36x optical zoom & auto-tracking",
      "Instant push alerts on iOS and Android smartphone apps",
      "Rugged IP67 weatherproofing & IK10 vandal resistance",
    ],
    benefits: [
      "Deters intrusion and unauthorized perimeter trespassing",
      "High-resolution evidentiary footage with face & license plate clarity",
      "Remote live view and playback from anywhere across the globe",
      "Lower business insurance premiums through certified surveillance",
    ],
    specifications: [
      { label: "Resolution Options", value: "2MP Full HD, 5MP Super HD, 8MP 4K UHD" },
      { label: "Night Vision Range", value: "30m to 150m IR & ColorVu Starlight" },
      { label: "Network Protocol", value: "PoE (Power over Ethernet), ONVIF Profile S/G/T" },
      { label: "Storage Architecture", value: "NVR Local RAID + Cloud Encrypted Backup" },
      { label: "Warranty", value: "2 Years Comprehensive Replacement Warranty" },
    ],
    faqs: [
      {
        question: "Can I view my CCTV footage remotely on my phone?",
        answer: "Yes, our systems include secure mobile applications for iOS and Android with zero monthly subscriptions, providing instant live view, playback, and push notifications.",
      },
      {
        question: "Do your cameras record color footage at night?",
        answer: "Yes, we deploy advanced Starlight and ColorVu sensor cameras that deliver full vivid color video even in near-pitch-black environments.",
      },
    ],
  },
  {
    id: "intercom-systems",
    slug: "intercom-systems",
    category: "Security Systems",
    categorySlug: "security-systems",
    name: "Intercom Systems",
    shortDescription:
      "Smart video door phones and multi-apartment IP communication systems with touchscreen monitors, mobile forwarding, and door-unlock integration.",
    detailedDescription:
      "Elevate entryway control and communication with D Technologies' advanced video intercom systems. Designed for luxury private residences, residential villas, and multi-tenant gated communities, our solutions combine crystal-clear two-way audio, wide-angle HD video, door station unlocking, and remote smartphone call forwarding.",
    image: "/images/services/service-intercom.jpg",
    heroImage: "/images/services/service-intercom.jpg",
    badge: "Smart Access",
    features: [
      "7-inch and 10-inch capacitive indoor color touchscreens",
      "1080p Full HD wide-angle outdoor camera with night vision",
      "One-touch electromagnetic and rim lock door opening",
      "Inter-flat and guard concierge direct call support",
      "Mobile app call forwarding when you are away from home",
      "RFID card & PIN code integrated keypad access",
    ],
    benefits: [
      "Visually verify every visitor before granting access",
      "Never miss a delivery or parcel with smartphone notification",
      "Seamless communication across rooms and guard cabins",
      "Sleek architectural design complementing modern entrances",
    ],
    specifications: [
      { label: "Display Size", value: "7\" to 10.1\" IPS Capacitive Touchscreens" },
      { label: "Camera Viewing Angle", value: "129° Horizontal, 75° Vertical" },
      { label: "Wiring System", value: "CAT6 IP / 2-Wire Hybrid PoE" },
      { label: "Lock Integration", value: "Supports 12V DC Electric Strikes & Magnetic Locks" },
      { label: "App Compatibility", value: "Hik-Connect, Smart Life, Dahua DMSS" },
    ],
    faqs: [
      {
        question: "Can I open the front door or gate from the intercom screen?",
        answer: "Yes, our intercom systems connect directly to your electric gate motor or magnetic door lock, allowing you to unlock with a single tap on the screen or phone app.",
      },
    ],
  },
  {
    id: "electronic-security",
    slug: "electronic-security",
    category: "Security Systems",
    categorySlug: "security-systems",
    name: "Electronic Security Systems",
    shortDescription:
      "Multi-zone intruder alarm panels, perimeter infrared laser beams, glass break detectors, smoke alarms & 24/7 siren alert infrastructure.",
    detailedDescription:
      "Protect your property against unauthorized intrusions and environmental hazards. Our integrated electronic security systems feature multi-layered perimeter sensors, invisible photoelectric infrared beams along boundary walls, vibration detectors, and smoke/gas alarm monitors linked to cellular dialers and loud deterrence strobe sirens.",
    image: "/images/services/service-alarm.jpg",
    heroImage: "/images/services/service-alarm.jpg",
    badge: "Intruder Defense",
    features: [
      "Wireless & hardwired hybrid intruder alarm control panels",
      "Dual-optic PIR motion sensors with pet immunity up to 25kg",
      "Dual and quad photoelectric infrared boundary perimeter beams",
      "Loud 110dB outdoor siren with high-visibility flashing LED strobe",
      "GSM / 4G cellular automatic voice dialer calling up to 8 numbers",
      "Integrated smoke, fire, and LPG gas leakage sensors",
    ],
    benefits: [
      "Immediate psychological deterrence with loud strobes & sirens",
      "Instant emergency alerts sent directly to owners and security guards",
      "Full perimeter detection before an intruder touches doors or windows",
      "Unbroken operation with battery backup during power outages",
    ],
    specifications: [
      { label: "Zones Supported", value: "Up to 64 Wireless / 16 Hardwired Zones" },
      { label: "Wireless Range", value: "Up to 1,200m in open field (868MHz encrypted)" },
      { label: "Perimeter Beam Distance", value: "20m, 50m, 100m, 200m Dual Infrared Beams" },
      { label: "Backup Battery", value: "12V 7Ah rechargeable SLA battery (48 hrs backup)" },
      { label: "Certifications", value: "EN 50131 Grade 2 / CE Approved" },
    ],
    faqs: [
      {
        question: "Will household pets trigger false alarms?",
        answer: "No, our PIR sensors feature intelligent pet-immunity algorithms that filter out domestic pets weighing under 25kg while instantly detecting human intruders.",
      },
    ],
  },
  {
    id: "access-control",
    slug: "access-control",
    category: "Security Systems",
    categorySlug: "security-systems",
    name: "Access Control Systems",
    shortDescription:
      "Biometric fingerprint scanners, AI facial recognition terminals, RFID smart cards, turnstiles & automated time attendance management.",
    detailedDescription:
      "Take command of who enters your premises, rooms, and server facilities with D Technologies' access control systems. From contactless AI facial recognition terminals operating in 0.2 seconds to biometric fingerprint readers, automated tripod turnstiles, and cloud-based attendance software, we engineer impenetrable physical access management.",
    image: "/images/services/service-access.jpg",
    heroImage: "/images/services/service-access.jpg",
    badge: "Identity & Access",
    features: [
      "Contactless AI facial recognition matching in under 0.2 seconds",
      "Optical and capacitive fingerprint scanners with fake finger detection",
      "Mifare & EM-ID RFID proximity cards and encrypted key fobs",
      "Automated tripod turnstiles and flap barrier gates for pedestrian lobbies",
      "Centralized time-attendance software with automated payroll export",
      "Fail-safe 600lbs & 1200lbs electromagnetic locking mechanisms",
    ],
    benefits: [
      "Eliminate unauthorized entry and proxy buddy punching",
      "Audit trail logs of every entry and exit with exact timestamps",
      "Grant time-based access privileges to staff, contractors, and visitors",
      "Seamless integration with fire alarm systems for emergency auto-release",
    ],
    specifications: [
      { label: "Face Capacity", value: "Up to 50,000 Face Profiles" },
      { label: "Fingerprint Capacity", value: "Up to 10,000 Fingerprints" },
      { label: "Verification Speed", value: "< 0.2s with 99.9% accuracy" },
      { label: "Lock Compatibility", value: "Electro-magnetic locks, Drop bolts, Strikes" },
      { label: "Interface", value: "TCP/IP, Wi-Fi, RS485, Wiegand 26/34" },
    ],
    faqs: [
      {
        question: "What happens if there is a power failure or fire emergency?",
        answer: "All access control systems are configured with fail-safe power mechanisms and integrate with fire alarm panels to unlock instantly during an emergency.",
      },
    ],
  },
  {
    id: "gate-automation",
    slug: "gate-automation",
    category: "Automation Solutions",
    categorySlug: "automation-solutions",
    name: "Gate Automation",
    shortDescription:
      "Heavy-duty Italian sliding & swing gate motors, automated boom barriers, remote fobs, mobile phone control & safety obstacle photocells.",
    detailedDescription:
      "Experience effortless luxury and enhanced driveway security with automated gates from D Technologies. We specialize in Italian-engineered electro-mechanical sliding gate motors, articulating swing gate actuators, and high-speed toll boom barriers built to withstand extreme weather, heavy usage, and frequent cycles.",
    image: "/images/services/service-gate.jpg",
    heroImage: "/images/services/service-gate.jpg",
    badge: "Smart Entrances",
    features: [
      "Heavy-duty motors handling gate weights from 400kg up to 2500kg",
      "Rolling-code 433MHz handheld remote controls with 50m range",
      "Infrared safety photocells ensuring gates never close on vehicles or people",
      "Manual release key mechanism for operation during power failures",
      "Smartphone Wi-Fi / Bluetooth app control & auto-open geofencing",
      "Industrial high-speed boom barriers with 3m to 6m aluminum boom arms",
    ],
    benefits: [
      "Never step out into rain or dark driveways to open gates manually",
      "Protects vehicles from collision with intelligent obstacle reverse sensors",
      "Adds significant curb appeal and property value to villas and communities",
      "Robust oil-bath and grease-lubricated gearboxes for whisper-quiet travel",
    ],
    specifications: [
      { label: "Gate Types Supported", value: "Sliding Gates, Single/Double Swing, Telescopic Gates" },
      { label: "Weight Capacity", value: "600kg, 1000kg, 1500kg, 2500kg" },
      { label: "Opening Speed", value: "12m to 24m per minute" },
      { label: "Duty Cycle", value: "Residential (70%) to Heavy Industrial (100% Intensive)" },
      { label: "Motor Brand Partners", value: "Beninca (Italy), Somfy (France), Nice, BFT" },
    ],
    faqs: [
      {
        question: "Can an automated gate be opened manually during a power cut?",
        answer: "Yes, each motor features a personalized ergonomic manual release key that instantly disengages the drive gear for effortless manual sliding or swinging.",
      },
    ],
  },
  {
    id: "home-automation",
    slug: "home-automation",
    category: "Automation Solutions",
    categorySlug: "automation-solutions",
    name: "Home Automation",
    shortDescription:
      "Architectural touch glass switches, intelligent scene lighting, smart climate control, motorized curtains & centralized voice assistant management.",
    detailedDescription:
      "Transform your home into an intelligent, adaptive living space. D Technologies designs bespoke home automation systems that orchestrate smart lighting scenes, motorized curtain tracks, multi-room air conditioning, entertainment systems, and security sensors into one cohesive touch-panel and voice-controlled ecosystem.",
    image: "/images/services/service-home.jpg",
    heroImage: "/images/services/service-home.jpg",
    badge: "Smart Living",
    features: [
      "Tempered capacitive touch glass switchboards in custom finishes",
      "Curated lifestyle mood scenes (e.g., Welcome, Movie Night, Goodnight, Away)",
      "Motorized drapery and roller blind automation with sunrise scheduling",
      "Smart AC & climate control with ambient temperature optimization",
      "Seamless voice control via Apple Siri, Google Assistant & Amazon Alexa",
      "Energy monitoring analytics showing real-time household power consumption",
    ],
    benefits: [
      "Supreme comfort and convenience across every room in your villa",
      "Up to 25% energy savings through intelligent automated shutdowns",
      "Check and control your home appliances from anywhere in the world",
      "Retrofittable solutions that install without damaging existing walls",
    ],
    specifications: [
      { label: "Protocol Ecosystem", value: "Zigbee 3.0, Z-Wave Plus, KNX & Wi-Fi" },
      { label: "Control Interfaces", value: "Touch Glass Panels, Mobile App, Voice, Automation Sensors" },
      { label: "Switch Finishes", value: "Black Crystal, White Crystal, Champagne Gold, Brushed Metal" },
      { label: "Compatibility", value: "Apple HomeKit, Google Home, Amazon Alexa, Home Assistant" },
      { label: "Warranty", value: "3 Years Comprehensive Guarantee" },
    ],
    faqs: [
      {
        question: "Do I need to rewire my entire house for smart home automation?",
        answer: "No, our smart touch modules and wireless Zigbee switches fit directly into standard electrical backboxes without modifying existing concealed piping or wall finishes.",
      },
    ],
  },
  {
    id: "solar-power-plants",
    slug: "solar-power-plants",
    category: "Solar Energy",
    categorySlug: "solar-energy",
    name: "Grid-Tied Solar Power Plants",
    shortDescription:
      "High-efficiency rooftop photovoltaic systems, bi-directional net metering, tier-1 mono PERC panels & smart string inverters for zero electric bills.",
    detailedDescription:
      "Harness the abundant power of the sun and slash your recurring electricity expenses by up to 90%. D Technologies provides turnkey rooftop on-grid solar solutions for residential bungalows, commercial buildings, educational institutions, and industrial plants, managing everything from structural engineering and shadow analysis to government net metering liaising.",
    image: "/images/services/service-solar.jpg",
    heroImage: "/images/services/service-solar.jpg",
    badge: "Renewable Energy",
    features: [
      "Tier-1 Mono PERC & TopCon bi-facial solar panels with 22%+ efficiency",
      "High-yield on-grid smart string inverters with dual MPPT tracking",
      "Bi-directional net metering with state electricity boards (TANGEDCO/BESCOM)",
      "Hot-dip galvanized heavy-gauge mounting structures rated for 150km/h winds",
      "Real-time mobile generation telemetry with cloud power monitoring",
      "Turnkey statutory approvals, safety certifications & net-meter installation",
    ],
    benefits: [
      "Slash residential and industrial electricity bills by 80% to 95%",
      "Rapid ROI payback typically achieved within 3 to 4.5 years",
      "25-year linear performance warranty on photovoltaic panels",
      "Protects against rising commercial electricity tariff escalations",
    ],
    specifications: [
      { label: "System Capacities", value: "3kW, 5kW, 10kW, 25kW, 50kW up to 500kW+" },
      { label: "Solar Module Type", value: "Tier-1 Mono PERC Half-Cut / TopCon (550Wp - 590Wp)" },
      { label: "Inverter Type", value: "Transformerless Grid-Tied Inverters with 98.6% efficiency" },
      { label: "Monitoring System", value: "Wi-Fi / 4G Real-time generation smartphone portal" },
      { label: "Panel Performance Warranty", value: "25 Years (84.8% output guaranteed at year 25)" },
    ],
    faqs: [
      {
        question: "How does net metering work with grid-tied solar?",
        answer: "During daytime, your solar panels generate power to run your property. Excess solar electricity flows into the government grid, spinning your net meter backwards. You are only billed for net units consumed.",
      },
    ],
  },
];
