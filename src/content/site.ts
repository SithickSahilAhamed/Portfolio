/**
 * Portfolio copy, project links, and the résumé path.
 * Update this file when the résumé or a project changes.
 *
 * Set `resumeHref` to a file in `public/` (for example
 * "/resume/Sithick-Sahil-Ahamed.pdf") once that PDF is published.
 * Leave it null to hide the download action.
 */
export const resumeHref: string | null = "/resume/Sithick-Sahil-Ahamed.pdf";

export const profile = {
  name: "Sithick Sahil Ahamed",
  givenName: "Sithick",
  role: "Full-stack developer",
  location: "Chennai",
  email: "sithicksahilahamed8625@gmail.com",
  phone: "+91 63822 56881",
  phoneHref: "tel:+916382256881",
  github: "https://github.com/SithickSahilAhamed",
  githubLabel: "GitHub",
  linkedin: "https://www.linkedin.com/in/sithicksahilahamed/",
  linkedinLabel: "LinkedIn",
  portrait: "/portrait.jpg",
  portraitAlt: "Portrait of Sithick Sahil Ahamed",
  introduction:
    "I’m Sithick, a full-stack developer in Chennai. I’ve shipped a website for a paying client, led the React frontend for an education platform, and built booking and payment workflows for a court-booking app.",
} as const;

export const pageMeta = {
  title: "Sithick Sahil Ahamed — Full-stack developer",
  description:
    "Sithick Sahil Ahamed is a full-stack developer in Chennai. He has shipped a client website, led the React frontend for a tuition-centre platform, and built booking and payment workflows.",
} as const;

export type ProjectLink = {
  href: string;
  label: string;
};

export type Project = {
  id: string;
  title: string;
  audience: string;
  role: string;
  status: string;
  paragraphs: readonly string[];
  delivered: string;
  technologies: readonly string[];
  image?: {
    src: string;
    alt: string;
  };
  /** Shown when there is no screenshot. */
  aside?: {
    title: string;
    lines: readonly string[];
  };
  links: readonly ProjectLink[];
  featured: boolean;
};

export const projects: readonly Project[] = [
  {
    id: "jafi-associates",
    title: "Jafi Associates",
    audience: "Independent client project for a chartered accounting firm.",
    role: "Requirements, design, build, and deployment",
    status: "Shipped · 2024",
    paragraphs: [
      "Jafi Associates needed a public site that explained the firm’s audit, tax, and advisory services and gave clients a way to enquire.",
      "I gathered the requirements, designed the interface, and built a responsive site in HTML, CSS, and JavaScript. I deployed it, and the firm is using the live site.",
    ],
    delivered: "Shipped and live. Visitors can read the services and send an enquiry.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: {
      src: "/screenshots/jafi-associates.png",
      alt: "Homepage of the Jafi Associates website, showing the firm name, navigation, and contact details",
    },
    links: [
      {
        href: "https://jafiassociates.com/",
        label: "Visit the Jafi Associates site",
      },
    ],
    featured: true,
  },
  {
    id: "gameztofly",
    title: "GamezToFly",
    audience: "Independent project for GamezToFly, a badminton academy in Porur.",
    role: "Academy site and court-booking flow",
    status: "Live site · 2026",
    paragraphs: [
      "The public site is the academy’s own site, not a separate demo. Visitors can read the coaching programmes and book a court on the same domain: choose an open slot, pay online, and get confirmation by email.",
      "I built that guest path, including slot states, email-based booking management, and Razorpay checkout and receipts. I also worked on cancellation, refund, and validation scenarios.",
    ],
    delivered:
      "The academy site is live, and court booking is on it. Guests choose a slot, pay, and receive an email confirmation.",
    technologies: ["JavaScript", "Node.js", "Firebase", "Razorpay"],
    aside: {
      title: "Guest journey",
      lines: [
        "Choose a court and a time slot",
        "Pay at checkout with Razorpay",
        "Receive a receipt by email",
      ],
    },
    links: [
      {
        href: "https://www.gameztofly.com/",
        label: "Visit the GamezToFly site",
      },
    ],
    featured: true,
  },
  {
    id: "bubblee",
    title: "Bubblee Institution",
    audience: "Team project for a tuition centre.",
    role: "Led the React frontend; contributed to the API and database",
    status: "Team project · 2025",
    paragraphs: [
      "I led the React frontend: course listings, faculty details, and a contact form. I also contributed to the Express APIs and the MongoDB integration behind those screens.",
    ],
    delivered:
      "The public repository holds the React frontend I led. The API and database work sat alongside that interface.",
    technologies: ["React", "Express", "MongoDB"],
    links: [
      {
        href: "https://github.com/SithickSahilAhamed/Bubblee",
        label: "View the React frontend",
      },
    ],
    featured: false,
  },
  {
    id: "bus-tracker",
    title: "Real-Time Bus Tracking System",
    audience: "Campus buses for Agni College of Technology.",
    role: "Map interface, accounts, and live location updates",
    status: "In development · since 2025",
    paragraphs: [
      "I am building a GPS tracking app for campus buses, aimed at commute visibility for 2,000+ students. Location updates go through REST APIs and Firebase, and a map shows where a bus is.",
    ],
    delivered:
      "A public demo is available for the map and sign-in. I am still developing the tracking experience.",
    technologies: ["React", "Firebase", "REST", "Leaflet"],
    image: {
      src: "/screenshots/bus-tracker-map.png",
      alt: "ACT To Go homepage with a campus map and bus position markers",
    },
    links: [
      {
        href: "https://bustracking-fe9fe.web.app/",
        label: "Open the tracking demo",
      },
      {
        href: "https://github.com/SithickSahilAhamed/BUS_TRACKER",
        label: "View the source",
      },
    ],
    featured: false,
  },
  {
    id: "traffic-signal",
    title: "Smart Traffic Signal Control",
    audience: "Meta × Scaler hackathon prototype.",
    role: "Integration, debugging, and the results dashboard",
    status: "Prototype · 2026",
    paragraphs: [
      "This is a simulated junction, not a signal on a real road. I integrated a Deep Q-Network with an OpenEnv environment, debugged the training loop, and put the episode results on a dashboard.",
    ],
    delivered:
      "A hackathon prototype of simulated signal decisions. It does not control a real intersection.",
    technologies: ["Python", "OpenEnv", "Deep Q-Network"],
    links: [
      {
        href: "https://github.com/SithickSahilAhamed/traffic-ai",
        label: "View the prototype source",
      },
    ],
    featured: false,
  },
];

export const skills: readonly { name: string; evidence: string }[] = [
  { name: "React", evidence: "Led the Bubblee frontend" },
  { name: "HTML, CSS, and JavaScript", evidence: "Shipped the Jafi Associates site" },
  { name: "Node.js and Firebase", evidence: "Built the GamezToFly booking flow" },
  { name: "Express and MongoDB", evidence: "Contributed APIs and data integration on Bubblee" },
  { name: "Java, C++, SQL, and DSA", evidence: "Coursework, plus 150+ problems on Striver’s TUF" },
];

export const about = {
  heading: "About and skills",
  paragraphs: [
    "I study B.E. Information Technology at Agni College of Technology, graduating in 2027, with a CGPA of 8.59. I take a brief from a requirement through to an interface someone can use.",
    "The skills below are the ones I have already used on a project, plus the foundations I practise in coursework.",
  ],
} as const;

export const education = {
  degree: "B.E. Information Technology",
  school: "Agni College of Technology, Chennai",
  dates: "2023–2027 · CGPA 8.59",
  summary:
    "Coursework covers software development, databases, and data structures and algorithms. I use those foundations on the projects above.",
  certifications:
    "Certifications: NPTEL Programming in Java, NPTEL Cloud Computing, EMC MERN Stack Development, and Cambridge English Upskill. Social Media Connect Star, Agni College of Technology, 2025.",
  leadership: [
    {
      title: "Technical symposium",
      detail:
        "I was Head and President of the 2025 technical symposium at Agni College of Technology. I coordinated 15+ volunteers and participants from 5+ colleges.",
    },
    {
      title: "St. Joseph’s College of Engineering",
      detail: "I won first place in a technical symposium there, against 20+ teams.",
    },
    {
      title: "Department ambassador",
      detail:
        "Since 2023 I have been a student ambassador for the Information Technology department, the liaison between students and faculty. I also guide school students through hands-on AI sessions in the AICTE IDEA Lab.",
    },
    {
      title: "Speak to Lead",
      detail:
        "I am president of the Speak to Lead club (IRIS CLUB). I mentor members on public speaking.",
    },
    {
      title: "Class representative",
      detail:
        "In my first year I was class representative, the link between my class and the faculty.",
    },
  ],
} as const;

export const contactCopy = {
  heading: "Contact",
  intro:
    "I am looking for junior full-stack and backend roles. Email is the most direct way to reach me.",
  sent: "Message sent. I will reply by email.",
  draft:
    "A draft opened in your email app. You still need to send it.",
  unavailable:
    "The form could not send the message. Email me directly and I will reply.",
} as const;
