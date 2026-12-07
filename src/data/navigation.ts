export interface NavItem {
  label: string;
  href: string;
  description?: string;
  badge?: string;
  children?: {
    label: string;
    href: string;
    description: string;
  }[];
}

export const navigationData: {
  mainNav: NavItem[];
  footerNav: {
    company: { label: string; href: string }[];
    services: { label: string; href: string }[];
    products: { label: string; href: string }[];
    support: { label: string; href: string }[];
  };
} = {
  mainNav: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    {
      label: "Services",
      href: "/services",
      children: [
        {
          label: "4-Channel CCTV Systems",
          href: "/services/cctv-4ch-systems",
          description: "Complete 4-camera DVR/NVR kits with smartphone live monitoring.",
        },
        {
          label: "HD & 4K IP Surveillance",
          href: "/services/cctv-installation",
          description: "Multi-channel 4K night-color security cameras for homes & businesses.",
        },
        {
          label: "Home Theatre Packages",
          href: "/services/home-theatre-packages",
          description: "5.1 / 7.1 Dolby Atmos speaker packages, AV receivers & 4K projectors.",
        },
        {
          label: "Attendance & Punching Machines",
          href: "/services/biometric-attendance-machines",
          description: "Face recognition, fingerprint punching terminals & Excel payroll reports.",
        },
        {
          label: "Video Door Phones & Intercom",
          href: "/services/intercom-systems",
          description: "HD touchscreen video intercoms with electric lock unlock.",
        },
        {
          label: "Door Access & Alarm Security",
          href: "/services/electronic-security",
          description: "EM door locks, shutter alarms & intrusion alert systems.",
        },
      ],
    },
    {
      label: "Products",
      href: "/products",
      children: [
        {
          label: "4-Channel CCTV Kits",
          href: "/products?category=4ch-cctv-systems",
          description: "Complete 4CH HD & IP camera security boxes",
        },
        {
          label: "Home Theatre Packages",
          href: "/products?category=home-theatre-packages",
          description: "5.1 / 7.1 Dolby Atmos speakers, AVRs & screens",
        },
        {
          label: "Attendance & Punching Machines",
          href: "/products?category=attendance-machines",
          description: "Fingerprint, Face Recognition & RFID attendance markers",
        },
        {
          label: "CCTV Cameras & NVRs",
          href: "/products?category=cctv-cameras",
          description: "4K ColorVu cameras, PTZ domes & 8CH-32CH recorders",
        },
        {
          label: "Intercom & Access Control",
          href: "/products?category=intercom-access",
          description: "Video door phones & biometric door locks",
        },
      ],
    },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
  footerNav: {
    company: [
      { label: "About WinTech", href: "/about" },
      { label: "Our Approach", href: "/about#approach" },
      { label: "Projects Portfolio", href: "/#projects" },
      { label: "Installation Gallery", href: "/gallery" },
      { label: "Service Locations", href: "/contact#locations" },
      { label: "Contact Us", href: "/contact" },
    ],
    services: [
      { label: "4-Channel CCTV Systems", href: "/services/cctv-4ch-systems" },
      { label: "HD & 4K IP Surveillance", href: "/services/cctv-installation" },
      { label: "Home Theatre Packages", href: "/services/home-theatre-packages" },
      { label: "Attendance & Punching Machines", href: "/services/biometric-attendance-machines" },
      { label: "Video Door Phones & Intercom", href: "/services/intercom-systems" },
      { label: "Door Access & Alarm Security", href: "/services/electronic-security" },
    ],
    products: [
      { label: "4-Channel CCTV System Kits", href: "/products?category=4ch-cctv-systems" },
      { label: "Dolby Atmos Home Theatres", href: "/products?category=home-theatre-packages" },
      { label: "Biometric Punching Machines", href: "/products?category=attendance-machines" },
      { label: "4K ColorVu Security Cameras", href: "/products?category=cctv-cameras" },
      { label: "Network Video Recorders (NVR)", href: "/products?category=cctv-cameras" },
      { label: "Video Door Phones", href: "/products?category=intercom-access" },
    ],
    support: [
      { label: "Request Free Demo & Quote", href: "/contact" },
      { label: "Book Site Inspection", href: "/contact?type=survey" },
      { label: "Annual Maintenance (AMC)", href: "/services" },
      { label: "WhatsApp Support", href: "https://wa.me/919526310873" },
      { label: "Warranty Verification", href: "/contact" },
      { label: "Terms & Conditions", href: "/contact" },
    ],
  },
};
