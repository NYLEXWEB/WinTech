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
    city: "Palakkad (Headquarters)",
    state: "Kerala",
    address: "MHS Road, Near Mettuvalavu, Pudunagaram, Palakkad 678503",
    phone: "+91 82817 23459",
    email: "info@dtechnologies.in",
    isHeadquarters: true,
    coverageAreas: ["Pudunagaram", "Palakkad Town", "Kollengode", "Chittur", "Alathur", "Nemmara", "Ottapalam", "Coimbatore Corridor"],
    projectsDone: 720,
  },
  {
    city: "Coimbatore",
    state: "Tamil Nadu",
    address: "18/4, Avinashi Road, Peelamedu, Coimbatore 641004",
    phone: "+91 82817 23459",
    email: "coimbatore@dtechnologies.in",
    isHeadquarters: false,
    coverageAreas: ["RS Puram", "Gandhipuram", "Saravanampatti", "Singanallur", "Podanur"],
    projectsDone: 290,
  },
  {
    city: "Madurai",
    state: "Tamil Nadu",
    address: "72, Bypass Road, Ponmeni, Madurai 625016",
    phone: "+91 82817 23459",
    email: "madurai@dtechnologies.in",
    isHeadquarters: false,
    coverageAreas: ["KK Nagar", "Anna Nagar", "Simmakkal", "Thirunagar", "Mattuthavani"],
    projectsDone: 180,
  },
  {
    city: "Tiruchirappalli",
    state: "Tamil Nadu",
    address: "45, Thillai Nagar Main Road, Trichy 620018",
    phone: "+91 82817 23459",
    email: "trichy@dtechnologies.in",
    isHeadquarters: false,
    coverageAreas: ["Thillai Nagar", "Cantonment", "KK Nagar", "Srirangam", "BHEL Township"],
    projectsDone: 140,
  },
  {
    city: "Salem & Tiruppur",
    state: "Tamil Nadu",
    address: "5, Junction Main Road, Meyyanur, Salem 636004",
    phone: "+91 82817 23459",
    email: "salem@dtechnologies.in",
    isHeadquarters: false,
    coverageAreas: ["Salem City", "Tiruppur Textile Belt", "Erode", "Namakkal", "Hosur"],
    projectsDone: 120,
  },
];
