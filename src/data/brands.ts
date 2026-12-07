export interface Brand {
  name: string;
  category: string;
  description: string;
  badge: string;
  logoText: string;
  logoImage: string;
  partnerTier: "Tier 1 Strategic OEM" | "Authorized Partner" | "Certified Integrator";
  specialty: string;
}

export const brandsData: Brand[] = [
  {
    name: "Hikvision",
    category: "4-Channel & 4K CCTV Systems",
    description:
      "World-leading manufacturer of ColorVu cameras, 4CH/8CH/16CH Turbo HD DVRs, AcuSense IP cameras, and NVRs.",
    badge: "Authorized Security OEM",
    logoText: "HIKVISION",
    logoImage: "/images/brands/hikvision.png",
    partnerTier: "Tier 1 Strategic OEM",
    specialty: "4K ColorVu, AcuSense & Turbo HD 4CH Kits",
  },
  {
    name: "Dahua Technology",
    category: "Smart CCTV & Video Door Phones",
    description:
      "Global video surveillance pioneer offering Starlight PTZ tracking cameras, WizSense NVRs, and IP intercoms.",
    badge: "Certified Systems Partner",
    logoText: "dahua",
    logoImage: "/images/brands/dahua.jpg",
    partnerTier: "Tier 1 Strategic OEM",
    specialty: "Starlight PTZ, Full-Color CCTV & Intercoms",
  },
  {
    name: "CP PLUS",
    category: "Surveillance & DVR Kits",
    description:
      "Trusted Indian surveillance brand specializing in value 4-channel CCTV combos, dome/bullet cameras, and mobile viewing.",
    badge: "Gold Integration Partner",
    logoText: "CP PLUS",
    logoImage: "/images/brands/cpplus.png",
    partnerTier: "Certified Integrator",
    specialty: "4CH/8CH DVR Packages & gCMOB Cloud",
  },
  {
    name: "eSSL Security",
    category: "Biometric Punching & Attendance",
    description:
      "Industry standard for biometric fingerprint punching machines, 3D face attendance terminals, and payroll software.",
    badge: "Premier Biometrics Partner",
    logoText: "eSSL",
    logoImage: "/images/brands/essl.jpg",
    partnerTier: "Authorized Partner",
    specialty: "Face & Fingerprint Attendance Markers",
  },
  {
    name: "Bosch Security",
    category: "Commercial Audio & Security",
    description:
      "Precision German engineering for commercial sound installations, public address amplifiers, and alarm panels.",
    badge: "Certified Audio Partner",
    logoText: "BOSCH",
    logoImage: "/images/brands/bosch.png",
    partnerTier: "Tier 1 Strategic OEM",
    specialty: "Acoustic Amplifiers & Commercial Alarms",
  },
  {
    name: "Honeywell",
    category: "Electronic Security & Alarms",
    description:
      "Commercial intrusion alarms, dual-optic motion detectors, perimeter sensors, and security panels.",
    badge: "Authorized System Partner",
    logoText: "Honeywell",
    logoImage: "/images/brands/honeywell.svg",
    partnerTier: "Tier 1 Strategic OEM",
    specialty: "Intruder Alarms & Shutter Contacts",
  },
  {
    name: "Fibaro",
    category: "Smart Lounge & Cinema Scene Control",
    description:
      "Smart scene controllers and seamless room lighting dimmers paired with living-room home theatre setups.",
    badge: "Smart Integration Partner",
    logoText: "FIBARO",
    logoImage: "/images/brands/fibaro.svg",
    partnerTier: "Certified Integrator",
    specialty: "Movie Night Lighting & Room Automation",
  },
  {
    name: "Somfy",
    category: "Motorized Cinema Screens & Shades",
    description:
      "Whisper-quiet French tubular motors for motorized projector screens and cinema blackout curtains.",
    badge: "Certified Motor Partner",
    logoText: "somfy.",
    logoImage: "/images/brands/somfy.svg",
    partnerTier: "Authorized Partner",
    specialty: "Motorized Projection Screens & Blackouts",
  },
];
