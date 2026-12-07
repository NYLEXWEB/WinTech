export interface CompanyInfo {
  name: string;
  legalName: string;
  tagline: string;
  slogan: string;
  description: string;
  shortDescription: string;
  phone: string;
  phoneDisplay: string;
  alternatePhone: string;
  email: string;
  salesEmail: string;
  supportEmail: string;
  whatsappNumber: string;
  whatsappUrl: string;
  address: {
    street: string;
    locality: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    fullAddress: string;
  };
  businessHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  stats: {
    yearsInBusiness: number;
    projectsCompleted: number;
    happyClients: number;
    supportAvailable: string;
    rating: number;
    reviewsCount: number;
  };
  googleMaps: {
    embedUrl: string;
    placeUrl: string;
    latitude: number;
    longitude: number;
  };
  social: {
    facebook: string;
    twitter: string;
    linkedin: string;
    instagram: string;
    youtube: string;
  };
}

export const companyData: CompanyInfo = {
  name: "WinTech",
  legalName: "WinTech Security & Electronics",
  tagline: "Smart CCTV, Home Theatre & Biometric Systems",
  slogan: "4-Channel CCTV Systems, Home Theatre Packages & Biometric Attendance Solutions",
  description:
    "WinTech is a trusted electronic security and audiovisual solutions provider specializing in 4-channel and HD/IP CCTV camera systems, custom Dolby Atmos home theatre packages, and biometric punching machines & attendance markers for homes, offices, and commercial establishments.",
  shortDescription:
    "4-Channel CCTV Systems, Custom Home Theatre Packages, Biometric Attendance & Punching Machines.",
  phone: "+919526310873",
  phoneDisplay: "+91 95263 10873",
  alternatePhone: "+91 95263 10873",
  email: "info@wintechsystems.in",
  salesEmail: "sales@wintechsystems.in",
  supportEmail: "support@wintechsystems.in",
  whatsappNumber: "919526310873",
  whatsappUrl:
    "https://wa.me/919526310873?text=Hello%20WinTech%20Team,%20I%20would%20like%20to%20enquire%20about%20your%20services%20and%20packages.",
  address: {
    street: "1st Floor, Pulimoottil Arcade, Thodupuzha - Muvattupuzha Rd",
    locality: "Near Bhima Jewellers, Opp. Adam Star Complex",
    city: "Thodupuzha",
    state: "Kerala",
    postalCode: "685584",
    country: "India",
    fullAddress:
      "1st Floor, Pulimoottil Arcade, Thodupuzha - Muvattupuzha Rd, near Bhima Jewellers, opposite Adam Star Complex, Thodupuzha, Kerala 685584, India",
  },
  businessHours: {
    weekdays: "Monday - Saturday: 9:30 AM - 7:30 PM",
    saturday: "Saturday: 9:30 AM - 7:30 PM",
    sunday: "Sunday: On-Call Support & Demo by Appointment",
  },
  stats: {
    yearsInBusiness: 10,
    projectsCompleted: 850,
    happyClients: 720,
    supportAvailable: "24/7 Priority Support",
    rating: 4.6,
    reviewsCount: 54,
  },
  googleMaps: {
    embedUrl:
      "https://maps.google.com/maps?q=WinTech,+Pulimoottil+Arcade,+Thodupuzha,+Kerala+685584&t=&z=16&ie=UTF8&iwloc=&output=embed",
    placeUrl: "https://www.google.com/maps/place/WinTech/@9.9014284,76.7095251,17z",
    latitude: 9.9014284,
    longitude: 76.7095251,
  },
  social: {
    facebook: "https://facebook.com/wintechsystems",
    twitter: "https://twitter.com/wintechsystems",
    linkedin: "https://linkedin.com/company/wintechsystems",
    instagram: "https://instagram.com/wintechsystems",
    youtube: "https://youtube.com/@wintechsystems",
  },
};
