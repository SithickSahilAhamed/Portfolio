export const resumeHref: string | null = "/resume/Sithick-Sahil-Ahamed.pdf";

export const profile = {
  name: "Sithick Sahil Ahamed",
  role: "Full-stack developer",
  location: "Chennai, India",
  email: "sithicksahilahamed8625@gmail.com",
  phone: "+91 63822 56881",
  phoneHref: "tel:+916382256881",
  github: "https://github.com/SithickSahilAhamed",
  linkedin: "https://www.linkedin.com/in/sithicksahilahamed/",
  portrait: "/portrait.jpg",
  portraitAlt: "Sithick Sahil Ahamed",
  introduction:
    "I build websites and web applications, from a client site for an accounting firm to online court bookings with Razorpay.",
} as const;

export type Project = {
  id: string;
  title: string;
  status: string;
  summary: string;
  technologies: readonly string[];
  image?: { src: string; alt: string };
  aside?: { title: string; lines: readonly string[] };
  links: readonly { href: string; label: string }[];
  featured: boolean;
};

export const projects: readonly Project[] = [
  {
    id: "jafi-associates",
    title: "Jafi Associates",
    status: "Client website · 2024",
    summary:
      "Designed, built, and deployed a responsive site that helps clients find the firm’s audit, tax, and advisory services and send an enquiry.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: {
      src: "/screenshots/jafi-associates.png",
      alt: "Jafi Associates homepage with the firm’s branding and service navigation",
    },
    links: [{ href: "https://jafiassociates.com/", label: "Visit Jafi Associates" }],
    featured: true,
  },
  {
    id: "gameztofly",
    title: "GamezToFly",
    status: "Court booking platform · 2026",
    summary:
      "Built the guest booking flow for a badminton academy in Porur, including slot availability, Razorpay checkout, and email confirmations. Also worked on cancellations, refunds, and validation.",
    technologies: ["JavaScript", "Node.js", "Firebase", "Razorpay"],
    aside: {
      title: "Guest booking flow",
      lines: [
        "Choose a court and time slot",
        "Pay online with Razorpay",
        "Get a confirmation by email",
      ],
    },
    links: [{ href: "https://www.gameztofly.com/", label: "Visit GamezToFly" }],
    featured: true,
  },
  {
    id: "bubblee",
    title: "Bubblee Institution",
    status: "Team project · 2025",
    summary:
      "Led the React frontend for a tuition centre’s course listings, faculty pages, and contact form. Also contributed to the Express API and MongoDB integration.",
    technologies: ["React", "Express", "MongoDB"],
    links: [{ href: "https://github.com/SithickSahilAhamed/Bubblee", label: "View React frontend" }],
    featured: false,
  },
  {
    id: "bus-tracker",
    title: "Campus Bus Tracker",
    status: "In development · since 2025",
    summary:
      "Building a map that shows live campus bus locations for Agni College of Technology. The public demo includes the map and sign-in.",
    technologies: ["React", "Firebase", "REST", "Leaflet"],
    image: {
      src: "/screenshots/bus-tracker-map.png",
      alt: "Campus bus tracking map with bus position markers",
    },
    links: [
      { href: "https://bustracking-fe9fe.web.app/", label: "Open demo" },
      { href: "https://github.com/SithickSahilAhamed/BUS_TRACKER", label: "View source" },
    ],
    featured: false,
  },
  {
    id: "traffic-signal",
    title: "Smart Traffic Signals",
    status: "Hackathon prototype · 2026",
    summary:
      "Integrated a Deep Q-Network with a simulated junction for the Meta × Scaler hackathon, debugged the training loop, and built a dashboard for episode results.",
    technologies: ["Python", "OpenEnv", "Deep Q-Network"],
    links: [{ href: "https://github.com/SithickSahilAhamed/traffic-ai", label: "View source" }],
    featured: false,
  },
];

export const skills = [
  { name: "React", evidence: "Led the Bubblee frontend" },
  { name: "HTML, CSS, and JavaScript", evidence: "Shipped the Jafi Associates website" },
  { name: "Node.js and Firebase", evidence: "Built the GamezToFly booking flow" },
  { name: "Express and MongoDB", evidence: "Contributed API and database work on Bubblee" },
  { name: "Java, C++, SQL, and DSA", evidence: "Coursework and 150+ practice problems on Striver’s TUF" },
] as const;

export const about = {
  paragraphs: [
    "I’m studying Information Technology at Agni College of Technology. My project work spans interface design, API integration, and deployment.",
    "I enjoy the details that make an application usable, whether that’s showing which court slots are available or making it easier for a commuter to find a campus bus.",
  ],
} as const;

export const education = {
  degree: "B.E. Information Technology",
  school: "Agni College of Technology, Chennai",
  dates: "2023–2027 · CGPA 8.68",
  certifications: [
    "NPTEL Programming in Java",
    "NPTEL Cloud Computing",
    "EMC MERN Stack Development",
    "Cambridge English Upskill",
  ],
  leadership: [
    {
      title: "Technical symposium",
      detail: "Led the 2025 campus symposium and coordinated 15+ volunteers and participants from 5+ colleges.",
    },
    {
      title: "First place at St. Joseph’s College of Engineering",
      detail: "Won a technical symposium event against 20+ teams.",
    },
    {
      title: "IT department ambassador",
      detail: "Connect students with faculty and guide school students through hands-on AI sessions in the AICTE IDEA Lab.",
    },
    {
      title: "Speak to Lead club president",
      detail: "Mentor members of the IRIS Club in public speaking.",
    },
    {
      title: "First-year class representative",
      detail: "Represented my class in discussions with faculty.",
    },
    {
      title: "Social Media Connect Star",
      detail: "Recognized by Agni College of Technology in 2025.",
    },
  ],
} as const;

export const contactCopy = {
  heading: "Let’s connect",
  intro: "I’m looking for junior full-stack and backend roles. Email is the most direct way to reach me.",
  sent: "Message sent. I will reply by email.",
  draft: "A draft opened in your email app. You still need to send it.",
  unavailable: "The form could not send the message. Email me directly and I will reply.",
} as const;
