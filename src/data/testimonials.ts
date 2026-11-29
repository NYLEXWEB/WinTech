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
    name: "Rajesh Sivasubramanian",
    role: "Managing Director",
    companyOrLocation: "Apex Logistics Hub, Palakkad",
    rating: 5,
    date: "2 weeks ago",
    content:
      "D Technologies transformed the security of our 80,000 sq.ft logistics warehouse. The 4K CCTV coverage and infrared boundary alarm system give us complete peace of mind. Their engineering team is punctual, technically sharp, and always available on WhatsApp.",
    projectType: "CCTV & Intruder Alarms",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    isLocalGuide: true,
  },
  {
    id: "t2",
    name: "Dr. K. Meenakshi Sundaram",
    role: "Chief Cardiologist & Villa Owner",
    companyOrLocation: "Luxury Villa, Palakkad",
    rating: 5,
    date: "a month ago",
    content:
      "The Beninca Italian sliding gate motor and touch glass home automation they installed at my residence are flawless. Opening the gate with the remote or mobile phone as I drive up is an everyday luxury. Truly five-star workmanship.",
    projectType: "Gate & Home Automation",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    isLocalGuide: true,
  },
  {
    id: "t3",
    name: "Anandhakumar Krishnan",
    role: "President, RWA",
    companyOrLocation: "Prestige Silver Springs (120 Villas)",
    rating: 5,
    date: "3 weeks ago",
    content:
      "Managing visitor verification across 120 villas was a daily headache before D Technologies installed the IP video intercom and boom barriers. Now residents receive doorbell calls on their smartphones even when traveling abroad.",
    projectType: "IP Intercom & Boom Barriers",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
    isLocalGuide: false,
  },
  {
    id: "t4",
    name: "V. Chandrasekaran",
    role: "Plant Operations Head",
    companyOrLocation: "Precision Auto Spares, Sriperumbudur",
    rating: 5,
    date: "2 months ago",
    content:
      "Our 100kW rooftop solar power plant was commissioned on schedule with complete TANGEDCO net metering approval. Our daytime electricity bills have dropped by over 88%. D Technologies is our go-to partner for all engineering solutions.",
    projectType: "100kW Grid-Tied Solar Plant",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
    isLocalGuide: true,
  },
  {
    id: "t5",
    name: "Pooja Narayanan",
    role: "Architect & Interior Designer",
    companyOrLocation: "Narayanan Design Studio, Adyar",
    rating: 5,
    date: "3 weeks ago",
    content:
      "As an architect, aesthetics matter just as much as security. D Technologies concealed all cables meticulously and installed sleek black-face touch switches and video door phones that blended effortlessly into the interior palette.",
    projectType: "Architectural Smart Home & VDP",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    isLocalGuide: false,
  },
  {
    id: "t6",
    name: "Suresh Babu",
    role: "Facility Director",
    companyOrLocation: "Central Commercial Mall, Coimbatore",
    rating: 5,
    date: "a month ago",
    content:
      "We deployed their facial recognition biometric speedgates and Hikvision PTZ cameras for our multi-tier retail hub. The throughput is instantaneous and their prompt annual maintenance service is top notch.",
    projectType: "Biometric Turnstiles & PTZ CCTV",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80",
    isLocalGuide: true,
  },
];
