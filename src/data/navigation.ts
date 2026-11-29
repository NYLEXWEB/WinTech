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
          label: "CCTV Camera Installation",
          href: "/services/cctv-installation",
          description: "4K UHD, AI-assisted video analytics & night vision surveillance.",
        },
        {
          label: "Intercom Systems",
          href: "/services/intercom-systems",
          description: "IP video door phone & multi-apartment communication panels.",
        },
        {
          label: "Electronic Security Systems",
          href: "/services/electronic-security",
          description: "Intruder alarms, perimeter laser barriers & sensor monitoring.",
        },
        {
          label: "Access Control Systems",
          href: "/services/access-control",
          description: "Biometric fingerprint, RFID cards & facial recognition gates.",
        },
        {
          label: "Gate Automation",
          href: "/services/gate-automation",
          description: "Heavy-duty sliding, swing motors & automatic boom barriers.",
        },
        {
          label: "Home Automation",
          href: "/services/home-automation",
          description: "Smart lighting, climate control & mobile IoT centralized living.",
        },
        {
          label: "Grid-Tied Solar Power",
          href: "/services/solar-power-plants",
          description: "High-efficiency rooftop solar systems with bi-directional net metering.",
        },
      ],
    },
    {
      label: "Products",
      href: "/products",
      children: [
        { label: "CCTV Cameras", href: "/products?category=cctv-cameras", description: "Dome, Bullet, PTZ & 4K Panoramic Cameras" },
        { label: "DVR & NVR Systems", href: "/products?category=nvr-systems", description: "Multi-channel Network Video Recorders" },
        { label: "Intercom Devices", href: "/products?category=intercom-devices", description: "Touchscreen Indoor & Outdoor Panels" },
        { label: "Access Control Devices", href: "/products?category=access-control-devices", description: "Biometric & Face Recognition Scanners" },
        { label: "Gate Automation Equipment", href: "/products?category=gate-automation-equipment", description: "Heavy Duty Italian Motors & Boom Barriers" },
        { label: "Home Automation Devices", href: "/products?category=home-automation-devices", description: "Smart Switches, Touch Panels & Hubs" },
        { label: "Solar Panels & Inverters", href: "/products?category=solar-panels", description: "Tier-1 Mono PERC Panels & On-Grid Inverters" },
      ],
    },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
  footerNav: {
    company: [
      { label: "About Us", href: "/about" },
      { label: "Our Approach", href: "/about#approach" },
      { label: "Why Choose Us", href: "/about#why-us" },
      { label: "Projects Portfolio", href: "/gallery" },
      { label: "Service Locations", href: "/contact#locations" },
      { label: "Careers", href: "/contact" },
    ],
    services: [
      { label: "CCTV Installation", href: "/services/cctv-installation" },
      { label: "IP Intercom Systems", href: "/services/intercom-systems" },
      { label: "Access Control Systems", href: "/services/access-control" },
      { label: "Intruder Security Alarms", href: "/services/electronic-security" },
      { label: "Sliding & Swing Gate Automation", href: "/services/gate-automation" },
      { label: "Smart Home Automation", href: "/services/home-automation" },
      { label: "Rooftop Solar Plants", href: "/services/solar-power-plants" },
    ],
    products: [
      { label: "4K IP Security Cameras", href: "/products?category=cctv-cameras" },
      { label: "AI Network Recorders (NVR)", href: "/products?category=nvr-systems" },
      { label: "Smart Video Door Phones", href: "/products?category=intercom-devices" },
      { label: "Biometric & RFID Readers", href: "/products?category=access-control-devices" },
      { label: "Italian Gate Automation Motors", href: "/products?category=gate-automation-equipment" },
      { label: "Touch Glass Smart Switches", href: "/products?category=home-automation-devices" },
      { label: "Mono PERC Solar Modules", href: "/products?category=solar-panels" },
    ],
    support: [
      { label: "Help & Consultation", href: "/contact" },
      { label: "Request a Free Site Survey", href: "/contact?type=survey" },
      { label: "Annual Maintenance (AMC)", href: "/services" },
      { label: "WhatsApp Support", href: "https://wa.me/918281723459" },
      { label: "Warranty Verification", href: "/contact" },
      { label: "Terms & Conditions", href: "/contact" },
    ],
  },
};
