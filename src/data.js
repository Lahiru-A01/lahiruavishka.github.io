// All portfolio content lives here. Edit this file to update the site.
export const profile = {
  name: "Hi, I'm Lahiru!",
  email: "lahiruavishka01@gmail.com",
  github: "https://github.com/Lahiru-A01",
  linkedin: "https://www.linkedin.com/in/lahiruavishka",
  availability: "Available for internships and graduate roles",
  role: "Software engineer and Computer Science student at Delhi Technological University.",
  intro:
    "This year I worked on the Product Engineering team at PickMe, and I'm now researching audio-visual deepfake detection for my final-year project.",
  phrases: ["web applications.", "automation tools.", "deep-learning systems.", "reliable software."],
};

export const nav = [
  ["about", "About"],
  ["experience", "Experience"],
  ["education", "Education"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];

export const about = [
  "I'm a B.Tech Computer Science student who likes building software that is useful and easy to use. My work spans web development, test automation and machine learning, and I care about clean code, clear communication and finishing what I start.",
  "At PickMe I ran user acceptance testing, built automation tools and developed a sentiment analysis pipeline. At DTU I'm part of a group research project on reliable audio-visual deepfake detection.",
];

export const skills = [
  ["Web", "HTML, CSS, JavaScript, React"],
  ["Machine learning", "Python, PyTorch, OpenCV, Scikit-learn, Hugging Face Transformers, Librosa"],
  ["Automation and tools", "Appium, Jira, Git and GitHub"],
];

export const experience = [
  {
    title: "Pre-Production and Research Intern",
    company: "Digital Mobility Solutions Lanka PLC (PickMe), Colombo, Sri Lanka",
    date: "Jun – Sep 2026",
    summary: "Worked with the Product Engineering team on product research, testing, automation and internal tools.",
    points: [
      "Ran User Acceptance Testing (UAT) and researched product improvements.",
      "Built a trip-cancellation test automation workflow with Appium.",
      "Developed tools for competitor price analysis and Jira ticket generation.",
      "Built a Reddit sentiment analysis pipeline and researched alternative OTP solutions.",
      "Contributed research and product ideas for PickMe Rescue, an on-demand vehicle recovery marketplace concept.",
    ],
  },
];

export const education = [
  { school: "Delhi Technological University (DTU)", detail: "B.Tech in Computer Science and Engineering", date: "Undergraduate" },
  { school: "Bandaranayake College Gampaha", detail: "G.C.E Advanced Level, Physical Science Stream", date: "2020" },
];

export const projects = [
  {
    title: "Reliability-Aware Audio-Visual Deepfake Detection",
    tag: "Ongoing research",
    cats: ["ml"],
    text: "Final-year research on detecting audio-visual deepfakes under manipulation and modality shifts, with a focus on modality reliability, uncertainty estimation and open-set detection.",
    tech: "Python, PyTorch, OpenCV, Librosa, Hugging Face Transformers, Scikit-learn",
  },
  {
    title: "Expression-Invariant Face Recognition",
    cats: ["ml"],
    text: "A deep-learning system that recognises people across different facial expressions.",
    tech: "Python, PyTorch, BlazeFace, MobileFaceNet, ArcFace",
    link: "#",
  },
  {
    title: "Reddit Sentiment Analysis Pipeline",
    cats: ["automation", "ml"],
    text: "Built during my PickMe internship to track public sentiment on Reddit using keyword search and text analysis.",
    tech: "Python, NLP",
  },
  {
    title: "E-commerce Application",
    cats: ["web"],
    text: "A web application for an online shopping experience.",
    tech: "React.js",
    link: "#",
  },
];

export const filters = [
  ["all", "All"],
  ["web", "Web"],
  ["ml", "Machine learning"],
  ["automation", "Automation"],
];
