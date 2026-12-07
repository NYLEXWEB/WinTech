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
    id: "villa-4ch-cctv",
    title: "Villa 4-Channel CCTV & Video Entry",
    category: "CCTV Systems",
    location: "Residential Estate",
    client: "Private Homeowner",
    year: "2026",
    image: "/images/projects/project-villa.jpg",
    description:
      "Clean perimeter 4-channel ColorVu camera deployment paired with a 7-inch IP video door phone and live smartphone remote playback.",
    specs: ["4CH ColorVu Package", "1TB Surveillance HDD", "Smartphone App Sync", "Video Door Phone"],
  },
  {
    id: "office-attendance-cctv",
    title: "Corporate Punching & IP CCTV Network",
    category: "Attendance & CCTV",
    location: "Business Center",
    client: "Commercial Enterprise",
    year: "2025",
    image: "/images/projects/project-commercial.jpg",
    description:
      "Combined 16-channel IP surveillance and contactless face-recognition attendance terminals syncing daily staff logs directly to HR payroll.",
    specs: ["Face Attendance Terminals", "16CH PoE NVR Array", "Excel Payroll Export", "UPS Power Backup"],
  },
  {
    id: "dolby-home-cinema",
    title: "5.1.2 Acoustic Home Theatre Lounge",
    category: "Home Theatre Packages",
    location: "Private Residence",
    client: "Family Cinema Room",
    year: "2026",
    image: "/images/services/service-home-theatre-v2.jpg",
    description:
      "Turnkey acoustic wood-panelled living cinema outfitted with matte black tower speakers, subwoofer, center channel, and 4K AV receiver.",
    specs: ["5.1.2 Dolby Atmos", "Walnut Acoustic Slats", "4K HDR AV Receiver", "Concealed Oxygen-Free Wiring"],
  },
  {
    id: "tower-biometric-punching",
    title: "Multi-Shift Punching & Access Control",
    category: "Attendance Systems",
    location: "Commercial Tower",
    client: "IT & Healthcare Office",
    year: "2026",
    image: "/images/projects/project-tower.jpg",
    description:
      "High-speed biometric face and fingerprint punching machines connected with electromagnetic glass-door access controllers.",
    specs: ["Zero-Touch Face Recognition", "600lb Magnetic Door Locks", "Shift Attendance Software", "Clean Concealed Piping"],
  },
];
