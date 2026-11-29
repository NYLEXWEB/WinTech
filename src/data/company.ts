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
  name: "D Technologies",
  legalName: "D Technologies Private Limited",
  tagline: "Choreographing Your Security & Automation Needs",
  slogan: "Total Electronic Security, Smart Automation & Green Solar Solutions",
  description:
    "D Technologies is a premier technology integration company delivering enterprise-grade electronic security systems, smart home automation, gate automation, and grid-tied solar energy solutions for luxury villas, commercial towers, industrial facilities, and gated communities.",
  shortDescription:
    "Leading provider of high-definition CCTV security, biometric access control, smart home automation, automated gates, and rooftop solar power plants.",
  phone: "+918281723459",
  phoneDisplay: "+91 82817 23459",
  alternatePhone: "+91 82817 23459",
  email: "info@dtechnologies.in",
  salesEmail: "sales@dtechnologies.in",
  supportEmail: "support@dtechnologies.in",
  whatsappNumber: "918281723459",
  whatsappUrl: "https://wa.me/918281723459?text=Hello%20D%20Technologies,%20I%20would%20like%20to%20enquire%20about%20your%20services.",
  address: {
    street: "MHS Road, Near Mettuvalavu",
    locality: "Pudunagaram",
    city: "Palakkad",
    state: "Kerala",
    postalCode: "678503",
    country: "India",
    fullAddress: "MHS Road, Near Mettuvalavu, Pudunagaram, Palakkad, Kerala 678503, India",
  },
  businessHours: {
    weekdays: "Monday - Saturday: 9:00 AM - 7:30 PM",
    saturday: "Saturday: 9:00 AM - 7:30 PM",
    sunday: "Sunday: Emergency & Field Support Only",
  },
  stats: {
    yearsInBusiness: 12,
    projectsCompleted: 1450,
    happyClients: 1200,
    supportAvailable: "24/7 Priority Support",
    rating: 4.9,
    reviewsCount: 380,
  },
  googleMaps: {
    embedUrl:
      "https://maps.google.com/maps?q=D+Technologies+MHS+Road+Pudunagaram+Palakkad+Kerala+678503&t=&z=16&ie=UTF8&iwloc=&output=embed",
    placeUrl: "https://maps.app.goo.gl/gygLytJHkm1Mu9Jy5",
    latitude: 10.7027,
    longitude: 76.6974,
  },
  social: {
    facebook: "https://facebook.com/dtechnologies",
    twitter: "https://twitter.com/dtechnologies",
    linkedin: "https://linkedin.com/company/dtechnologies",
    instagram: "https://instagram.com/dtechnologies",
    youtube: "https://youtube.com/@dtechnologies",
  },
};
