export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  location: string;
  client: string;
  year: string;
  image: string;
  description: string;
  specs: string[];
}

export const projectsData: ProjectItem[] = [
  {
    id: "luxury-villa-omr",
    title: "Luxury Waterfront Villa Smart Ecosystem",
    category: "Full Integration",
    location: "Palakkad, Kerala",
    client: "Private Residence",
    year: "2026",
    image: "/images/projects/project-villa.jpg",
    description:
      "Comprehensive technology deployment combining 4K ColorVu CCTV, biometric access control, Italian sliding gate motor, smart touch lighting automation, and a 10kW rooftop on-grid solar plant.",
    specs: ["16x 4K Hikvision Cameras", "Beninca 1000kg Gate Motor", "Fibaro Home Automation", "10kW Tata Solar Rooftop"],
  },
  {
    id: "commercial-tech-park",
    title: "Olympia Tech Park Corporate Security & Access",
    category: "Security Systems",
    location: "Coimbatore Industrial Corridor",
    client: "Global Software Enterprises",
    year: "2025",
    image: "/images/projects/project-commercial.jpg",
    description:
      "Enterprise security deployment featuring 64 high-speed IP cameras, centralized 32-terabyte NVR storage array, automated tripod turnstile barriers, and biometric attendance sync.",
    specs: ["64x AI PTZ & Bullet Cameras", "4x High-Speed Optical Turnstiles", "eSSL Face Terminals", "Central Command Center"],
  },
  {
    id: "manufacturing-solar-plant",
    title: "100kW Industrial Grid-Tied Solar Plant",
    category: "Solar Energy",
    location: "Sriperumbudur Industrial Hub",
    client: "Precision Auto Components Ltd.",
    year: "2025",
    image: "/images/projects/project-solar.jpg",
    description:
      "Turnkey industrial rooftop photovoltaic power plant utilizing Tier-1 mono PERC half-cut modules, Havells three-phase string inverters, and bi-directional LT net metering.",
    specs: ["180x 550Wp Mono Modules", "2x 50kW Havells On-Grid Inverters", "Annual Generation: ~150,000 Units", "90% Energy Bill Offset"],
  },
  {
    id: "high-rise-access-control",
    title: "The Pearl Residences Access Control",
    category: "Access Control",
    location: "Kochi Marine Drive",
    client: "Residential High-Rise Tower",
    year: "2026",
    image: "/images/projects/project-tower.jpg",
    description:
      "Contactless facial recognition access controllers deployed at main elevators, clubhouse gym, swimming pool gates, and multi-level basement car parking.",
    specs: ["12x Visible Light Face Terminals", "Elevator Floor Restriction Controller", "1,500 Resident Profiles", "Zero-Touch Access"],
  },
];
