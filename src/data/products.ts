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
  { name: "CCTV Cameras", slug: "cctv-cameras" },
  { name: "DVR Systems", slug: "dvr-systems" },
  { name: "NVR Systems", slug: "nvr-systems" },
  { name: "Intercom Devices", slug: "intercom-devices" },
  { name: "Access Control", slug: "access-control-devices" },
  { name: "Gate Automation", slug: "gate-automation-equipment" },
  { name: "Home Automation", slug: "home-automation-devices" },
  { name: "Solar Panels", slug: "solar-panels" },
  { name: "Solar Inverters", slug: "solar-inverters" },
];

export const productsData: ProductItem[] = [
  {
    id: "cctv-hik-4k-colorvu",
    name: "Hikvision 8MP 4K ColorVu Turret IP Camera",
    category: "CCTV Cameras",
    categorySlug: "cctv-cameras",
    brand: "Hikvision",
    badge: "Top Seller",
    shortDescription:
      "24/7 full-color imaging in pitch darkness with 4K resolution, deep learning human/vehicle classification, and built-in microphone.",
    image: "/images/products/hikvision-turret.jpg",
    specifications: [
      { label: "Sensor Resolution", value: "8 Megapixel 4K (3840 × 2160)" },
      { label: "Lens Focal Length", value: "2.8mm / 4mm fixed lens options" },
      { label: "Night Vision", value: "ColorVu warm supplementary light up to 40m" },
      { label: "Protection", value: "IP67 weather resistant" },
      { label: "Audio", value: "Built-in omnidirectional noise-filtering mic" },
    ],
    features: ["AcuSense AI motion filter", "H.265+ ultra-low bitrate", "MicroSD storage up to 512GB", "PoE 802.3af"],
  },
  {
    id: "cctv-dahua-5mp-ptz",
    name: "Dahua 5MP 25x Starlight Auto-Tracking PTZ",
    category: "CCTV Cameras",
    categorySlug: "cctv-cameras",
    brand: "Dahua Technology",
    badge: "Enterprise",
    shortDescription:
      "High-speed precision pan-tilt-zoom camera with 25x optical zoom, perimeter laser tracking, and 150m smart IR night vision.",
    image: "/images/products/dahua-ptz.jpg",
    specifications: [
      { label: "Optical Zoom", value: "25x Optical, 16x Digital" },
      { label: "Sensor", value: "1/2.8\" STARVIS™ CMOS" },
      { label: "IR Distance", value: "Up to 150 meters Smart IR" },
      { label: "Pan/Tilt Speed", value: "Pan: 300°/s; Tilt: 200°/s" },
      { label: "Vandal Resistance", value: "IK10 & IP67" },
    ],
    features: ["Deep learning perimeter protection", "Auto tracking of moving targets", "SMD Plus analytics", "Hi-PoE support"],
  },
  {
    id: "nvr-hik-32ch-4k",
    name: "Hikvision 32-Channel 4K AcuSense NVR",
    category: "NVR Systems",
    categorySlug: "nvr-systems",
    brand: "Hikvision",
    badge: "Flagship",
    shortDescription:
      "Ultra-high bandwidth 32-channel network video recorder supporting up to 12MP cameras, 4 SATA drive bays, and smart AI search.",
    image: "/images/products/hikvision-nvr.jpg",
    specifications: [
      { label: "IP Channels", value: "32 Channels up to 12MP" },
      { label: "Incoming Bandwidth", value: "256 Mbps high-throughput" },
      { label: "SATA Bays", value: "4 SATA interfaces up to 16TB each (64TB Total)" },
      { label: "Video Outputs", value: "Dual HDMI 4K + Independent VGA" },
      { label: "Decoding Format", value: "H.265+ / H.265 / H.264" },
    ],
    features: ["AcuSense false alarm reduction", "Smart search for target classification", "Cloud P2P instant setup", "Audio I/O"],
  },
  {
    id: "dvr-cp-plus-16ch",
    name: "CP PLUS 16-Channel 5M-N HD DVR",
    category: "DVR Systems",
    categorySlug: "dvr-systems",
    brand: "CP PLUS",
    badge: "High Value",
    shortDescription:
      "Versatile 16-channel hybrid digital video recorder supporting HDCVI, AHD, TVI, CVBS, and IP cameras with InstaOn cloud connectivity.",
    image: "/images/products/hikvision-nvr.jpg",
    specifications: [
      { label: "Supported Channels", value: "16 BNC Analog + 8 Extra IP Channels" },
      { label: "Recording Resolution", value: "5M-N, 1080P, 720P realtime" },
      { label: "Hard Drive Capacity", value: "2 SATA Ports up to 16TB each" },
      { label: "Mobile Monitoring", value: "gCMOB / iCMOB app compatibility" },
      { label: "Power Supply", value: "12V DC / 3A" },
    ],
    features: ["5-in-1 auto-detect video inputs", "Smart AI motion detection", "InstaOn zero router setup", "Audio over coaxial"],
  },
  {
    id: "intercom-hik-7inch-ip",
    name: "Hikvision 7\" Luxury IP Video Door Phone Kit",
    category: "Intercom Devices",
    categorySlug: "intercom-devices",
    brand: "Hikvision",
    badge: "Popular",
    shortDescription:
      "Sleek glass touch monitor and brushed metal outdoor door station with 2MP fisheye lens, RFID card reader, and mobile door unlocking.",
    image: "/images/services/service-intercom.jpg",
    specifications: [
      { label: "Display Screen", value: "7-Inch Capacitive IPS Touchscreen (1024×600)" },
      { label: "Door Station Camera", value: "2MP HD with 129° wide-angle fisheye lens" },
      { label: "Access Reader", value: "Mifare 13.56MHz Contactless Card Reader" },
      { label: "Power Delivery", value: "Standard PoE IEEE802.3af" },
      { label: "Relay Outputs", value: "2 Door lock relays" },
    ],
    features: ["Hik-Connect mobile call notification", "MicroSD storage for visitor snapshots", "Noise suppression mic", "Tamper alarm"],
  },
  {
    id: "access-essl-face-finger",
    name: "eSSL SilkBio Contactless Face & Fingerprint Terminal",
    category: "Access Control Devices",
    categorySlug: "access-control-devices",
    brand: "eSSL Security",
    badge: "Enterprise",
    shortDescription:
      "High-speed biometric terminal featuring 3D facial recognition, SilkID fingerprint sensor, and automated time-attendance software.",
    image: "/images/services/service-access.jpg",
    specifications: [
      { label: "Face Capacity", value: "3,000 Faces (Visible Light 3D)" },
      { label: "Fingerprint Capacity", value: "4,000 Fingerprints (SilkID sensor)" },
      { label: "Card Capacity", value: "10,000 RFID Proximity Cards" },
      { label: "Transaction Logs", value: "100,000 Records buffer" },
      { label: "Communication", value: "TCP/IP, USB Host, Wi-Fi" },
    ],
    features: ["Anti-spoofing algorithm (anti-photo/video)", "Recognition in under 0.3s", "Wiegand output to turnstiles", "Battery backup option"],
  },
  {
    id: "gate-beninca-sliding-motor",
    name: "Beninca Bull 8 Oil-Bath Sliding Gate Motor (Italy)",
    category: "Gate Automation Equipment",
    categorySlug: "gate-automation-equipment",
    brand: "Beninca",
    badge: "Italian Luxury",
    shortDescription:
      "Heavy-duty Italian electro-mechanical sliding gate operator for gates up to 800kg, featuring oil-bath lubrication and built-in control board.",
    image: "/images/products/beninca-motor.jpg",
    specifications: [
      { label: "Max Gate Weight", value: "800 kg (1200kg & 2000kg options available)" },
      { label: "Motor Voltage", value: "230V AC with magnetic limit switches" },
      { label: "Opening Speed", value: "10.5 meters / minute" },
      { label: "Lubrication", value: "Continuous Oil-Bath for zero thermal fatigue" },
      { label: "Origin", value: "100% Made in Italy" },
    ],
    features: ["Built-in obstacle amperometric sensor", "Personalized emergency release key", "Photocell auto-reverse", "Remote fobs included"],
  },
  {
    id: "home-fibaro-smart-touch",
    name: "Fibaro Walli Luxury Touch Switch & Dimmer Panel",
    category: "Home Automation Devices",
    categorySlug: "home-automation-devices",
    brand: "Fibaro",
    badge: "Smart Living",
    shortDescription:
      "European architectural smart switch with LED ring backlight, tactile response, power consumption measurement, and Z-Wave / Zigbee mesh.",
    image: "/images/services/service-home.jpg",
    specifications: [
      { label: "Wireless Standard", value: "Z-Wave Plus 700 / Zigbee 3.0" },
      { label: "Load Capacity", value: "Up to 10A per channel (resistive/inductive)" },
      { label: "Ring Light", value: "RGBW configurable status indicator" },
      { label: "Energy Metering", value: "Active power & energy consumption reports" },
      { label: "Installation", value: "Fits standard 60mm & Indian module boxes" },
    ],
    features: ["Scene controller multi-clicks", "Overheating & overload protection", "Voice controlled via Siri & Alexa", "Zero re-wiring needed"],
  },
  {
    id: "solar-tata-mono-550w",
    name: "Tata Power Solar 550Wp Mono PERC Half-Cut Module",
    category: "Solar Panels",
    categorySlug: "solar-panels",
    brand: "Tata Power Solar",
    badge: "Tier-1 Efficiency",
    shortDescription:
      "Ultra-high efficiency 144 half-cut monocrystalline photovoltaic module delivering up to 21.4% efficiency with PID and salt-mist resistance.",
    image: "/images/services/service-solar.jpg",
    specifications: [
      { label: "Rated Maximum Power", value: "550 Wp" },
      { label: "Module Efficiency", value: "21.4% Peak Efficiency" },
      { label: "Cell Configuration", value: "144 Half-Cut Monocrystalline Cells" },
      { label: "Mechanical Load", value: "Wind load: 2400Pa; Snow load: 5400Pa" },
      { label: "Dimensions", value: "2278 × 1134 × 35 mm" },
    ],
    features: ["25-year linear power warranty", "Anti-reflective toughened glass", "IP68 split junction box", "Positive power tolerance (+5W)"],
  },
  {
    id: "solar-havells-10kw-inverter",
    name: "Havells Enviro 10kW On-Grid Dual MPPT String Inverter",
    category: "Solar Inverters",
    categorySlug: "solar-inverters",
    brand: "Havells",
    badge: "High Yield",
    shortDescription:
      "Three-phase transformerless grid-tied solar inverter with dual independent MPPT channels, 98.6% peak efficiency, and Wi-Fi cloud data logger.",
    image: "/images/projects/project-solar.jpg",
    specifications: [
      { label: "Rated AC Output", value: "10,000 W Three Phase 415V" },
      { label: "Max Inverter Efficiency", value: "98.6% European Standard" },
      { label: "MPPT Trackers", value: "2 Independent MPPT Channels" },
      { label: "Max DC Input Voltage", value: "1100 V" },
      { label: "Ingress Protection", value: "IP65 Outdoor Cast Aluminum Enclosure" },
    ],
    features: ["Real-time smartphone generation app", "Natural convection cooling", "Type II SPD surge protection", "10-Year Manufacturer Warranty"],
  },
];
