export interface LocationItem {
  city: string;
  state: string;
  address: string;
  phone: string;
  email: string;
  isHeadquarters: boolean;
  coverageAreas: string[];
  projectsDone: number;
}

export const locationsData: LocationItem[] = [
  {
    city: "Thodupuzha (Showroom HQ)",
    state: "Kerala",
    address:
      "1st Floor, Pulimoottil Arcade, Thodupuzha - Muvattupuzha Rd, near Bhima Jewellers, Thodupuzha, Kerala 685584",
    phone: "+91 95263 10873",
    email: "info@wintechsystems.in",
    isHeadquarters: true,
    coverageAreas: ["Thodupuzha", "Muvattupuzha", "Pala", "Vannappuram", "Kattappana"],
    projectsDone: 520,
  },
  {
    city: "Commercial & Office Coverage",
    state: "Kerala",
    address: "On-Site CCTV & Attendance Installation Fleet across Idukki & Ernakulam East",
    phone: "+91 95263 10873",
    email: "sales@wintechsystems.in",
    isHeadquarters: false,
    coverageAreas: ["Retail Showrooms", "Offices", "Clinics", "Hospitals", "Schools"],
    projectsDone: 210,
  },
  {
    city: "Home Theatre Acoustic Team",
    state: "Kerala",
    address: "Custom Home Cinema Consultation & Calibration for Villas & Residences",
    phone: "+91 95263 10873",
    email: "support@wintechsystems.in",
    isHeadquarters: false,
    coverageAreas: ["Living Room Cinemas", "Dedicated Theatres", "5.1 / 7.1 Atmos", "4K Projectors"],
    projectsDone: 120,
  },
];
