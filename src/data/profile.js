export const profile = {
  name: "Abir Bani",
  monogram: "AB",
  tagline: "Building systems. Creating stories. Connecting ideas.",
  role: "Computer Engineering Student",
  specialty: "Cybersecurity & Cloud Engineering",
  headline: "Engineer by logic, creative by nature.",
  intro:
    "Computer engineering student specializing in Cybersecurity & Cloud Engineering, exploring the intersection between technology and creativity.",
  editorialNote: "A logical mind, a creative soul.",
  location: "Korba, Tunisia",
  email: "abirbany@gmail.com",
  phone: "+216 28 561 774",
  phoneHref: "tel:+21628561774",
  // Existing profile links from portfolio setup; update anytime if needed.
  linkedin: "https://www.linkedin.com/in/abir-bani/",
  github: "https://github.com/abirbani0705", // Replace with your active GitHub URL if different
  // Place your PDF in /public (e.g., public/Abir_Bani_CV.pdf) and set cvUrl: "/Abir_Bani_CV.pdf"
  cvUrl: "",
  statusCard: {
    status: "OPEN TO OPPORTUNITIES",
    role: "COMPUTER ENGINEERING STUDENT",
    location: "TUNISIA",
  },
  about: {
    heading: "More than just a keyboard and a screen.",
    subhead: "Between code and creativity.",
    storyTabs: [
      {
        id: "story",
        label: "profile.txt",
        title: "Curious by instinct, structured by training.",
        paragraphs: [
          "I am a second-year computer engineering student at ESPRIT in Tunisia, specializing in Cybersecurity and Cloud Engineering, after earning my Bachelor's degree in Computer Systems Engineering (IoT & Embedded Systems) at ISTIC.",
          "I love understanding how things work behind the scenes — from packet paths, Linux services, and cloud monitoring to full-stack applications — and imagining how they could look when paired with thoughtful visual storytelling.",
        ],
      },
      {
        id: "engineering",
        label: "systems.log",
        title: "How I think as an engineer.",
        paragraphs: [
          "My technical curiosity centers on cybersecurity and network defense, cloud infrastructure, virtualization, containerization, observability, and intelligent applications.",
          "Whether designing segmented GNS3 topologies with IPsec VPNs and Prometheus supervision or building software in Python, Java, and React Native, I focus on systems that are reliable, measurable, and clear.",
        ],
      },
      {
        id: "creative",
        label: "studio.cfg",
        title: "Why creativity belongs right next to code.",
        paragraphs: [
          "Outside the terminal, I work across graphic design, video editing, photography, digital marketing, and handmade accessory design. Exploring typography, color balance, and brand narratives sharpens how I design interfaces and explain complex systems.",
          "Different perspectives. One curious mind.",
        ],
      },
    ],
    outsideTerminal: [
      { label: "Graphic design & video editing", detail: "Visual identities, labels, reels & promotional edits" },
      { label: "Photography", detail: "Framing light, everyday textures & storytelling" },
      { label: "Handmade accessory creation", detail: "Tactile craft, beads, color harmony & small-batch pieces" },
      { label: "Learning languages", detail: "Connecting across cultures and technical communities" },
      { label: "Technology exploration", detail: "Testing labs, networks, AI tools & cloud workflows" },
    ],
  },
  education: [
    {
      period: "2025 – Present",
      degree: "Engineering Degree in Computer Science — Cybersecurity & Cloud Engineering",
      institution: "ESPRIT, Tunisia",
      note: "Currently in the second year of the engineering cycle.",
      tag: "ENGINEERING CYCLE",
    },
    {
      period: "2022 – 2025",
      degree: "Bachelor's Degree in Computer Systems Engineering — IoT & Embedded Systems",
      institution: "ISTIC, Borj Cédria, Tunisia",
      note: "Built a strong foundation in systems architecture, electronics, networking, and embedded development.",
      tag: "BACHELOR",
    },
    {
      period: "2022",
      degree: "Scientific Baccalaureate",
      institution: "Korba, Tunisia",
      note: "Mathematics, physics, and scientific foundations.",
      tag: "BACCALAUREATE",
    },
  ],
  languages: [
    { name: "Arabic", level: "Native", script: "العربية", dots: 5, accent: "orange" },
    { name: "French", level: "Fluent", script: "Français", dots: 4, accent: "cyan" },
    { name: "English", level: "Fluent", script: "English", dots: 4, accent: "pink" },
    { name: "Turkish", level: "Intermediate", script: "Türkçe", dots: 3, accent: "yellow" },
  ],
};
