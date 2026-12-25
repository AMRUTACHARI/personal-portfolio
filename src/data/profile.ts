import type { ProfileConfig } from "@/types/portfolio";

/**
 * Centralized personal configuration for Amrut Achari.
 * Edit values here to update personal details, links, portrait paths,
 * resume URL, GitHub username, and availability across the entire site.
 */
export const profileConfig: ProfileConfig = {
  name: "Amrut Achari",
  shortName: "Amrut",
  initials: "AA",
  title: "Frontend Developer & Creative Technologist",
  education: "Bachelor of Computer Applications (BCA)",
  location: "Karnataka, India",
  timezone: "Asia/Kolkata",
  availability: "Open to internships and opportunities",
  isAvailable: true,
  email: "amrutachari11112086@gmail.com",
  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME || "",
  // Replace null with "/images/avatar.webp" or "/images/portrait.webp" once added to public/images/
  avatarImage: null,
  portraitImage: "/images/portrait.webp",
  // Resume PDF served from public/resume/
  resumePath: "/resume/amrut-achari-resume.pdf",
  heroRotatingWords: [
    { word: "Design", rotation: -3 },
    { word: "Build", rotation: 2.5 },
    { word: "Develop", rotation: -2 },
    { word: "Create", rotation: 3 },
  ],
  heroSupportingText:
    "I'm Amrut Achari, a frontend developer and BCA student passionate about building intelligent applications, beautiful interfaces and meaningful digital experiences.",
  aboutIntro:
    "I am a Bachelor of Computer Applications (BCA) student from Karnataka, India, focused on crafting responsive, interactive web applications where thoughtful interface design meets practical full-stack engineering and AI.",
  aboutStory: [
    "My path into software development started with curiosity about how interfaces respond to human input—why certain digital tools feel effortless while others create friction. That curiosity led me from HTML, CSS, and JavaScript fundamentals into React, Next.js, TypeScript, and motion engineering.",
    "Alongside frontend craft, my BCA studies and independent builds have drawn me toward backend architecture with Python, FastAPI, MongoDB, and Supabase, as well as integrating machine learning workflows into approachable user interfaces.",
    "Today I focus on building original, interactive product prototypes—from weather intelligence and botanical diagnostics to personalized fitness systems and AI workflow orchestration—while continuing to refine my engineering fundamentals.",
  ],
  careerGoals:
    "Seeking frontend engineering, full-stack development, or creative technology internships and entry-level opportunities where I can contribute clean code, thoughtful UI/UX, and rapid prototyping.",
  interests: [
    "Frontend Development",
    "Full Stack Development",
    "Artificial Intelligence",
    "Machine Learning",
    "Creative Web Development",
    "UI/UX Design",
  ],
  personalInterests: [
    "Interactive Canvas & Motion Studies",
    "Design Systems & Typography",
    "Applied Machine Learning Experiments",
    "Sketching UI Flows on Paper",
  ],
  spokenLanguages: [
    { name: "English", proficiency: "Professional" },
    { name: "Kannada", proficiency: "Native" },
    { name: "Hindi", proficiency: "Conversational" },
  ],
  currentlyLearning: [
    "Advanced GSAP ScrollTrigger Choreography",
    "Full-Stack Type Safety with Next.js & Supabase",
    "Applied ML Model Serving via FastAPI",
    "Accessible Motion & Web Performance",
  ],
  socials: {
    github: {
      label: "GitHub",
      // Update with your exact GitHub profile URL and set configured: true
      href: "https://github.com/AMRUTACHARI/",
      handle: "@amrutachari (configure in profile.ts)",
      configured: true,
    },
    linkedin: {
      label: "LinkedIn",
      // Update with your exact LinkedIn profile URL and set configured: true
      href: "https://www.linkedin.com/in/amrut-achari-7353ab377/",
      handle: "Amrut Achari (configure in profile.ts)",
      configured: true,
    },
    email: {
      label: "Email",
      href: "mailto:amrutachari11112086@gmail.com",
      handle: "amrutachari11112086@gmail.com",
      configured: true,
    },
  },
  timeline: [
    {
      id: "bca-degree",
      period: "Ongoing",
      title: "Bachelor of Computer Applications (BCA)",
      subtitle: "Karnataka, India",
      description:
        "Building strong foundations in computer science, data structures, databases, object-oriented programming, and web engineering.",
      category: "Education",
    },
    {
      id: "frontend-craft",
      period: "Core Focus",
      title: "Frontend Engineering & Motion Design",
      subtitle: "React · Next.js · TypeScript · GSAP",
      description:
        "Exploring component architecture, responsive typography, HTML5 Canvas interactions, and accessible animation systems.",
      category: "Learning",
    },
    {
      id: "fullstack-ai",
      period: "Current Builds",
      title: "Full-Stack & AI Product Prototyping",
      subtitle: "Python · FastAPI · Supabase · ML",
      description:
        "Designing and developing end-to-end concepts including ATMOS AI, FLORAai, GROSSFIT AI, and AgentOS to solve practical user problems.",
      category: "Project",
    },
  ],
  process: [
    {
      step: "01",
      title: "Discover",
      description:
        "Clarify user pain points, technical constraints, and core product goals before writing a single line of code.",
      deliverable: "Problem framing & feature scope",
    },
    {
      step: "02",
      title: "Plan",
      description:
        "Map information architecture, API boundaries, database schemas, and modular component hierarchies.",
      deliverable: "System flow & data models",
    },
    {
      step: "03",
      title: "Design",
      description:
        "Establish typographic rhythm, editorial spacing, interactive states, and accessible color contrast in both themes.",
      deliverable: "Interactive UI & motion specs",
    },
    {
      step: "04",
      title: "Develop",
      description:
        "Implement clean TypeScript components, server routes, Canvas/GSAP interactions, and typed backend integrations.",
      deliverable: "Modular production codebase",
    },
    {
      step: "05",
      title: "Test",
      description:
        "Verify responsiveness from 320px to 1920px, keyboard navigation, edge cases, and form validation.",
      deliverable: "Cross-viewport & type checks",
    },
    {
      step: "06",
      title: "Deploy",
      description:
        "Optimize bundles, configure environment variables securely, and ship with clean SEO metadata on Vercel.",
      deliverable: "Live monitored deployment",
    },
  ],
  footerRotatingWords: ["Create", "Design", "Engineer", "Animate", "Ship"],
};
