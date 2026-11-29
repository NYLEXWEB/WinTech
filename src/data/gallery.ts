export interface GalleryItem {
  id: string;
  title: string;
  category: "cctv" | "security" | "access" | "gate" | "home" | "solar";
  categoryLabel: string;
  image: string;
  location: string;
  description: string;
}

export const galleryCategories = [
  { label: "All Projects", category: "all" },
  { label: "CCTV Installations", category: "cctv" },
  { label: "Electronic Security", category: "security" },
  { label: "Access Control", category: "access" },
  { label: "Gate Automation", category: "gate" },
  { label: "Home Automation", category: "home" },
  { label: "Solar Installations", category: "solar" },
];

export const galleryData: GalleryItem[] = [
  {
    id: "gal-1",
    title: "4K ColorVu Perimeter Security Array",
    category: "cctv",
    categoryLabel: "CCTV Installation",
    image: "/images/services/service-cctv.jpg",
    location: "Riverside Villa, Palakkad",
    description: "Perimeter starlight 4K bullet camera mounted on architectural concrete facade.",
  },
  {
    id: "gal-2",
    title: "Olympia Tech Park Corporate Security",
    category: "cctv",
    categoryLabel: "CCTV Installation",
    image: "/images/projects/project-commercial.jpg",
    location: "Commercial Complex, Guindy",
    description: "Multi-channel continuous feeds and discreet exterior cameras across corporate campus.",
  },
  {
    id: "gal-3",
    title: "Infrared Perimeter Defense & Optical Beams",
    category: "security",
    categoryLabel: "Electronic Security",
    image: "/images/services/service-alarm.jpg",
    location: "Luxury Residence, Anna Nagar",
    description: "Discreet architectural intruder alarm sensor blending into wall finishes.",
  },
  {
    id: "gal-4",
    title: "Touchscreen IP Video Door Intercom",
    category: "security",
    categoryLabel: "Intercom & Security",
    image: "/images/services/service-intercom.jpg",
    location: "Modern Villa, Boat Club",
    description: "Flush dark-glass IP video door phone with brushed bronze-gunmetal trim.",
  },
  {
    id: "gal-5",
    title: "Optical Speedgate Glass Flap Barriers",
    category: "access",
    categoryLabel: "Access Control",
    image: "/images/services/service-access.jpg",
    location: "FinTech Tower, OMR",
    description: "Minimalist stainless-steel and glass optical turnstiles with green LED indicators.",
  },
  {
    id: "gal-6",
    title: "Prestige High-Rise Residences Access",
    category: "access",
    categoryLabel: "Access Control",
    image: "/images/projects/project-tower.jpg",
    location: "Prestige High-Rise, Kochi",
    description: "Elevator access restriction and lobby facial recognition controllers.",
  },
  {
    id: "gal-7",
    title: "Italian Motorized Slatted Driveway Gate",
    category: "gate",
    categoryLabel: "Gate Automation",
    image: "/images/services/service-gate.jpg",
    location: "Waterfront Villa, ECR",
    description: "Motorized matte charcoal slatted gate with discrete indicator on lit travertine wall.",
  },
  {
    id: "gal-8",
    title: "Contemporary Villa Automated Entrance",
    category: "gate",
    categoryLabel: "Gate Automation",
    image: "/images/projects/project-villa.jpg",
    location: "Private Residence, Palakkad",
    description: "Matte dark metal sliding gate integrated with stone wall and ground path lighting.",
  },
  {
    id: "gal-9",
    title: "Architectural Glass Touch Switches",
    category: "home",
    categoryLabel: "Home Automation",
    image: "/images/services/service-home.jpg",
    location: "Scandinavian Modern Living Room",
    description: "Black tempered glass touch switch panel with soft warm LED backlight rings.",
  },
  {
    id: "gal-10",
    title: "Penthouse Panoramic Living & Automation",
    category: "home",
    categoryLabel: "Home Automation",
    image: "/images/hero/hero-bg.jpg",
    location: "Luxury Penthouse, Kochi",
    description: "Single-app ecosystem orchestrating lighting scenes, climate control, and security.",
  },
  {
    id: "gal-11",
    title: "Rooftop Monocrystalline Solar Installation",
    category: "solar",
    categoryLabel: "Solar Energy",
    image: "/images/services/service-solar.jpg",
    location: "Terrace Villa, Salem",
    description: "All-black monocrystalline rooftop solar panels with galvanized low-profile mounting.",
  },
  {
    id: "gal-12",
    title: "100kW Industrial Grid-Tied Solar Plant",
    category: "solar",
    categoryLabel: "Solar Energy",
    image: "/images/projects/project-solar.jpg",
    location: "Industrial Facility, Sriperumbudur",
    description: "High-yield photovoltaic array generating clean power and slashing electricity bills.",
  },
];
