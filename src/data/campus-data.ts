import type {
  BranchCategory,
  BranchTrack,
  CampusInfo,
  CampusReel,
  CoreMember,
  DeployedProject,
  ExecutiveLeader,
  FeeTier,
  PlacedAlumni,
  StatMetric,
  StudioDivision,
} from "@/types/campus";

export const CAMPUS_INFO: CampusInfo = {
  legalName: "Maurya Technical Private Limited",
  hindiName: "मौर्या टेक्निकल क्लासेज",
  shortBrand: "MAURYA TECHNICAL",
  tagline: "PVT. LTD. • TRAINING & PLACEMENT",
  address:
    "VIP Rd, beside Gurudwara Bhai Lalo Ji, Chota Barha, Gopal Puri, Alambagh, Lucknow, Uttar Pradesh 226005",
  plusCode: "QWX2+XH, Alambagh",
  hours: "Open Daily 9:00 AM – 9:00 PM",
  rating: "4.8",
  reviewCount: 150,
  fiveStarCount: 143,
  phoneDisplay: "+91 88582 98247",
  phoneHref: "tel:+918858298247",
  whatsappDisplay: "+91 88878 39689",
  whatsappHref: "https://wa.me/918887839689",
  email: "director@mauryatechnical.in",
  mapsUrl:
    "https://www.google.com/maps/place/Maurya+Technical+Private+Limited/@26.7999971,80.8988798,740m/data=!3m2!1e3!4b1!4m6!3m5!1s0x399bffeb1974f3a7:0xaa7308fb45f4241a!8m2!3d26.7999923!4d80.9014547!16s%2Fg%2F11h24jpghp",
  youtubeHandle: "@maurya_technical_lucknow",
  instagramHandle: "@maurya_technical_pvt_ltd",
};

export const NAV_LINKS = [
  { label: "Programs", href: "#programs" },
  { label: "Divisions", href: "#divisions" },
  { label: "Campus Tour", href: "#campus-tour" },
  { label: "Placements", href: "#placements" },
  { label: "Leadership", href: "#leadership" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_STATS: StatMetric[] = [
  { id: "rating", value: "4.8 ★ Rated", label: "150 Google Reviews", tone: "gold" },
  { id: "courses", value: "37+ Courses", label: "6 Engineering Branches", tone: "indigo" },
  { id: "fees", value: "₹4,000 Fees", label: "45-Day & 6-Mo Batches", tone: "emerald" },
];

export const TICKER_ITEMS = [
  "45-DAY INDUSTRIAL TRAINING ₹4,000",
  "6-MONTH CAREER PROGRAM ₹18,000",
  "4.8★ GOOGLE RATING (150 REVIEWS)",
  "7 SPECIALIZED DIVISIONS",
  "500+ HIRING PARTNERS",
  "VIP RD, ALAMBAGH, LUCKNOW",
];

export const DECK_DIVISIONS: StudioDivision[] = [
  {
    id: "web-design",
    code: "01",
    title: "Web & Software",
    shortTitle: "01 Web Design",
    stack: "MERN · Python AI · .NET",
    summary:
      "Production web applications, REST backends, cloud APIs, and enterprise automation portals built directly by trainees.",
    image: "/images/project-exam.webp",
  },
  {
    id: "machine-design",
    code: "02",
    title: "Machine & CAD",
    shortTitle: "02 Machine Design",
    stack: "AutoCAD · SolidWorks · CATIA",
    summary:
      "Parametric assemblies, sheet metal tooling, CNC simulation, and finite element validation for manufacturing teams.",
    image: "/images/project-commerce.webp",
  },
  {
    id: "circuit-design",
    code: "03",
    title: "Circuit & Embedded",
    shortTitle: "03 Circuit Design",
    stack: "PLC · SCADA · MATLAB · PCB",
    summary:
      "Industrial automation racks, sensor interfacing, multi-layer PCB schematics, and embedded hardware diagnostics.",
    image: "/images/computer-lab.webp",
    featured: true,
  },
  {
    id: "building-design",
    code: "04",
    title: "Building & Civil BIM",
    shortTitle: "04 Building Design",
    stack: "Revit BIM · STAAD Pro",
    summary:
      "Structural load modeling, residential and commercial floor planning, and estimation with live site drawings.",
    image: "/images/campus-building.webp",
  },
  {
    id: "interior-fashion",
    code: "05",
    title: "Interior & Fashion",
    shortTitle: "05 Interior Design",
    stack: "V-Ray · Pattern · Apparels",
    summary:
      "Photorealistic space visualization, textile surface CAD, digital pattern grading, and apparel production workflows.",
    image: "/images/event-2.webp",
  },
];

export const ALL_SEVEN_VERTICALS = [
  { code: "01", label: "01 Web Design", deckId: "web-design", focus: "React, Next.js, Django, Java & ASP.NET Core" },
  { code: "02", label: "02 Machine Design", deckId: "machine-design", focus: "SolidWorks, CATIA V5, NX CAD/CAM & ANSYS" },
  { code: "03", label: "03 Circuit Design", deckId: "circuit-design", focus: "PLC/SCADA, MATLAB, Embedded C & PCB Layout" },
  { code: "04", label: "04 Building Design", deckId: "building-design", focus: "AutoCAD Civil, Revit Architecture & STAAD Pro" },
  { code: "05", label: "05 Interior Design", deckId: "interior-fashion", focus: "3ds Max, V-Ray Lighting & Space Planning" },
  { code: "06", label: "06 Textile Design", deckId: "interior-fashion", focus: "Weave CAD, Print Repeats & Fabric Mapping" },
  { code: "07", label: "07 Fashion Design", deckId: "interior-fashion", focus: "Pattern Drafting, Garment Draping & Portfolio" },
];

export const FEE_TIERS: FeeTier[] = [
  {
    id: "45-days",
    eyebrow: "SUMMER / WINTER TRAINING",
    title: "45 Days / 6 Weeks",
    price: "₹4,000",
    description:
      "Daily 2-hr lab sessions, live industrial module & ISO certified completion.",
    accentTone: "crimson",
    highlights: ["Live project module", "Daily lab mentoring", "Verified completion certificate"],
  },
  {
    id: "6-months",
    eyebrow: "MOST POPULAR • PLACEMENT SUPPORT",
    title: "6 Months Career Program",
    price: "₹18,000",
    description:
      "Full-stack project sprints, corporate mentorship, mock interviews & hiring drives.",
    popular: true,
    accentTone: "crimson",
    highlights: ["Dedicated internship exposure", "Weekly mock technical rounds", "500+ hiring company drives"],
  },
  {
    id: "capstones",
    eyebrow: "FINAL YEAR CAPSTONES",
    title: "B.Tech / M.Tech / MBA",
    price: "₹4k – ₹5k",
    description:
      "B.Tech ₹4,000 | M.Tech ₹5,000 | MBA ₹5,000 — complete report, code & viva prep.",
    accentTone: "emerald",
    highlights: ["Synopsis & IEEE documentation", "Working live software / model", "End-to-end viva readiness"],
  },
];

export const BRANCH_TRACKS: BranchTrack[] = [
  {
    id: "cs-it",
    category: "cs",
    badge: "CS / IT • 8 TRACKS",
    title: "Software, AI & Cloud",
    image: "/images/project-exam.webp",
    durationNote: "45 Days & 6 Months",
    modules: [
      "Python, Django & Data Science",
      "MERN Full-Stack & TypeScript",
      "Java Spring Boot & ASP.NET Core",
      "Android Studio & Cloud DevOps",
    ],
  },
  {
    id: "mechanical-cad",
    category: "me",
    badge: "ME / AUTO • 7 TRACKS",
    title: "Mechanical & Industrial CAD",
    image: "/images/conference-room.webp",
    durationNote: "45 Days & 6 Months",
    modules: [
      "AutoCAD 2D/3D Drafting",
      "SolidWorks Parametric Assemblies",
      "CATIA V5 & NX CAD/CAM Modeling",
      "ANSYS FEA & CNC Programming",
    ],
  },
  {
    id: "ee-civil-design",
    category: "ee",
    badge: "EE · CIVIL · DESIGN • 12+ TRACKS",
    title: "VLSI, Civil BIM & Fashion",
    image: "/images/computer-lab.webp",
    durationNote: "45 Days & 6 Months",
    modules: [
      "PLC SCADA, MATLAB & PCB VLSI",
      "Revit Architecture & STAAD Pro",
      "3ds Max V-Ray Interior Studio",
      "Fashion & Textile CAD Apparels",
    ],
  },
];

export const BRANCH_FILTER_TABS: { id: BranchCategory; label: string }[] = [
  { id: "all", label: "All Branches (37+)" },
  { id: "cs", label: "CS / IT & Cloud" },
  { id: "me", label: "Mechanical CAD" },
  { id: "ee", label: "Electrical & VLSI" },
];

export const CAMPUS_REELS: CampusReel[] = [
  {
    id: "director-suite",
    title: "Director Executive Suite",
    roomLabel: "Leadership & Counseling",
    duration: "01:12",
    elapsed: "00:34 / 01:12",
    progressPct: 48,
    image: "/images/director-office.webp",
    caption: "One-on-one career counseling and academic project planning with Maurya Technical directors.",
  },
  {
    id: "conference",
    title: "Conference Briefing",
    roomLabel: "Seminar & Project Review",
    duration: "01:48",
    elapsed: "00:58 / 01:48",
    progressPct: 54,
    image: "/images/conference-room.webp",
    caption: "Architecture walkthroughs, technical seminars, and placement orientation in our smart conference hall.",
  },
  {
    id: "coding-lab",
    title: "Live Coding & Hardware Lab",
    roomLabel: "Practical Workstations",
    duration: "02:30",
    elapsed: "01:05 / 02:30",
    progressPct: 44,
    image: "/images/computer-lab.webp",
    caption: "Hands-on classroom coding batches, CAD modeling stations, and embedded test benches in Alambagh.",
  },
  {
    id: "mentoring",
    title: "Team Mentoring Sprint",
    roomLabel: "Peer & Trainer Desk",
    duration: "01:34",
    elapsed: "00:46 / 01:34",
    progressPct: 49,
    image: "/images/team-meeting.webp",
    caption: "Trainers guiding learners through live software debugging, ERP modules, and mock interview rounds.",
  },
  {
    id: "job-fair",
    title: "Mega Job Fair 2026",
    roomLabel: "Placement Drive",
    duration: "02:15",
    elapsed: "01:18 / 02:15",
    progressPct: 58,
    image: "/images/job-fair.webp",
    caption: "Direct campus recruitment drives connecting trained graduates with regional and national employers.",
  },
];

export const DEPLOYED_PROJECTS: DeployedProject[] = [
  {
    id: "erp",
    title: "Healthcare & ERP System",
    category: "CLIENT & TRAINEE BUILD",
    image: "/images/project-erp.webp",
  },
  {
    id: "ecommerce",
    title: "E-Commerce Cloud Platform",
    category: "CLIENT & TRAINEE BUILD",
    image: "/images/project-commerce.webp",
  },
  {
    id: "exam",
    title: "AI Exam Proctoring Portal",
    category: "CLIENT & TRAINEE BUILD",
    image: "/images/project-exam.webp",
  },
  {
    id: "hrms",
    title: "HRMS & Payroll Suite",
    category: "CLIENT & TRAINEE BUILD",
    image: "/images/project-hrms.webp",
  },
];

export const CAMPUS_EVENTS = [
  { id: "ev-1", image: "/images/event-1.webp", alt: "Foundation Day award ceremony at Maurya Technical" },
  { id: "ev-2", image: "/images/event-2.webp", alt: "Industry workshop cohort and student outreach" },
  { id: "ev-3", image: "/images/event-3.webp", alt: "Placement certificate distribution with directors" },
];

export const PLACED_ALUMNI: PlacedAlumni[] = [
  {
    id: "annu",
    name: "Annu Singh",
    role: "Software Developer",
    company: "NIVRAJ Software Solutions",
    image: "/images/placed-annu.webp",
  },
  {
    id: "kanti",
    name: "Kanti Pal",
    role: "Full-Stack Engineer",
    company: "Vartax Global Technologies",
    image: "/images/placed-kanti.webp",
  },
  {
    id: "saloni",
    name: "Saloni Katara",
    role: "Application Developer",
    company: "Vartax Global Technologies",
    image: "/images/placed-saloni.webp",
  },
];

export const EXECUTIVE_LEADERS: ExecutiveLeader[] = [
  {
    id: "vivek",
    role: "FOUNDER & DIRECTOR",
    name: "Vivek Kushawaha",
    credentials: "Asst. Prof & HOD (EE) at MGIMT AKTU • Ph.D Pursuing",
    image: "/images/vivek-kushawaha.webp",
  },
  {
    id: "deepak",
    role: "ADDITIONAL DIRECTOR",
    name: "Mr. Deepak Maurya",
    credentials: "Assistant Engineer (EE) • Embedded & Automation",
    image: "/images/deepak-maurya.webp",
  },
  {
    id: "kanchan",
    role: "MANAGING DIRECTOR (MD)",
    name: "Miss Kanchan Upadhyay",
    credentials: "MBA • 7–10 Yrs EdTech Operations & Placements",
    image: "/images/kanchan-upadhyay.png",
  },
  {
    id: "kirti",
    role: "COMPANY HR HEAD",
    name: "Mrs. Kirti Kushwaha",
    credentials: "10 Yrs Experience • Corporate Recruitment Head",
    image: "/images/kirti-kushwaha.webp",
  },
];

export const CORE_TEAM: CoreMember[] = [
  { name: "Miss. Sanyogita Rauniyar", role: "Center Incharge" },
  { name: "Mahima Yadav", role: "Project Manager" },
  { name: "Akriti Panday", role: "HR Executive" },
  { name: "Sakshi Verma", role: ".Net Trainer" },
  { name: "Miss Ayushi Singh", role: "Assistant Director" },
  { name: "Neha Yadav", role: "Project Manager" },
  { name: "Miss Tarannum", role: "Center Incharge" },
  { name: "Tanishka Singh", role: "HR Executive" },
];
