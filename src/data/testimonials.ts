export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  companyOrLocation: string;
  rating: number;
  date: string;
  content: string;
  projectType: string;
  avatar: string;
  isLocalGuide?: boolean;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: "t1",
    name: "Arjun Menon",
    role: "Showroom Owner",
    companyOrLocation: "Verified Google Customer",
    rating: 5,
    date: "2 weeks ago",
    content:
      "Installed a 4-Channel HD CCTV system from WinTech for my shop. Neat concealed cabling without spoiling the wall interiors, and the ColorVu night clarity on my mobile phone is outstanding.",
    projectType: "4-Channel CCTV System",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    isLocalGuide: true,
  },
  {
    id: "t2",
    name: "Dr. Pradeep Nair",
    role: "Homeowner",
    companyOrLocation: "Verified Google Customer",
    rating: 5,
    date: "3 weeks ago",
    content:
      "WinTech designed and calibrated our 5.1.2 Home Theatre package. The speaker positioning, rich subwoofer bass, and clean wall finish made our living room feel like a real cinema hall. Worth every rupee!",
    projectType: "5.1.2 Home Theatre Package",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    isLocalGuide: true,
  },
  {
    id: "t3",
    name: "Faisal Muhammed",
    role: "Operations Manager",
    companyOrLocation: "Retail & Distribution Office",
    rating: 5,
    date: "a month ago",
    content:
      "We purchased biometric face and fingerprint punching machines for 45 staff members. The attendance software generates Excel salary reports effortlessly and their WhatsApp support team helped train our HR staff.",
    projectType: "Attendance & Punching Machine",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
    isLocalGuide: false,
  },
  {
    id: "t4",
    name: "Deepak Varma",
    role: "Branch Manager",
    companyOrLocation: "Logistics Warehouse",
    rating: 4,
    date: "a month ago",
    content:
      "Got 8 IP CCTV cameras and 2 biometric attendance markers installed by the WinTech team. Prompt delivery, clear pricing, and quick response whenever we needed a playback demo.",
    projectType: "IP CCTV & Biometric Attendance",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
    isLocalGuide: true,
  },
  {
    id: "t5",
    name: "Sneha Krishnan",
    role: "Interior Architect",
    companyOrLocation: "Residence Project",
    rating: 5,
    date: "2 months ago",
    content:
      "As an architect, clean speaker wiring and compact hardware finishing matter most to my clients. WinTech integrated the home theatre speakers and CCTV turrets neatly into our ceiling design.",
    projectType: "Home Theatre & CCTV",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    isLocalGuide: false,
  },
  {
    id: "t6",
    name: "Ramesh Kumar",
    role: "Clinic Director",
    companyOrLocation: "Specialty Health Clinic",
    rating: 5,
    date: "2 months ago",
    content:
      "Excellent product quality and dependable after-sales support. Their 4-channel CCTV kit and office punching machine have been running smoothly without a single glitch.",
    projectType: "CCTV & Punching System",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80",
    isLocalGuide: true,
  },
];
