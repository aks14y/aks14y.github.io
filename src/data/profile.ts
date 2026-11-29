export const profile = {
  name: "Akshay Kumar A",
  role: "Senior Software Engineer · Frontend",
  location: "Bengaluru, India",
  email: "akshay.ajith9906@gmail.com",
  phone: "+91 9846433993",
  summary:
    "Frontend engineer with 5+ years of experience building scalable, accessible and well-tested web applications with React and TypeScript. I work comfortably both independently and in teams, with a focus on code quality, maintainability and continuous learning.",
  links: {
    github: "https://github.com/aks14y",
    linkedin: "https://www.linkedin.com/in/aks14y",
  },
  typed: [
    "micro-frontends",
    "design systems",
    "accessible UIs",
    "well-tested apps",
  ],
};

export const stats = [
  { value: "5+", label: "Years experience" },
  { value: "2", label: "Companies" },
  { value: "3", label: "Micro-frontend stacks" },
  { value: "4", label: "Test frameworks" },
];

export const experience = [
  {
    company: "Kalkitech",
    location: "Bengaluru, India",
    role: "Senior Software Engineer",
    period: "01/2023 – Present",
    project: "Kalki.io EIOT Platform · frontend and UI architecture",
    highlights: [
      {
        title: "Micro-frontends",
        text: "Contribute to the frontend architecture of an IoT platform, splitting the UI into independently developed and deployed micro-frontends that load together as one application at runtime using Webpack Module Federation.",
      },
      {
        title: "Shared platform layer",
        text: "Help expose a common design system, API layer, navigation, i18n and utilities from one app for the others to consume, so teams reuse them instead of copying code or importing each other's internals.",
      },
      {
        title: "Design system migration",
        text: "Moving the UI from MUI and styled-components to a shared design system built on React 19, React Aria and Tailwind CSS v4, giving every module the same look and accessibility behaviour.",
      },
      {
        title: "Deployment",
        text: "Support Docker-based builds released through Jenkins, so a single module can be updated without rebuilding the entire frontend.",
      },
      {
        title: "Incremental migration",
        text: "Kept existing embedded (iframe-based) components working and visually consistent with the new UI by giving each the shared design system and adding a routing layer to open each application the right way.",
      },
    ],
    earlier: [
      "Designed and implemented a micro-frontend architecture with Single-spa, React and TypeScript, so shared frontend features are deployed once and reused across multiple parent platforms.",
      "Integrated nLight lighting controllers, sensors and switches with BACnet/IP building automation systems for centralised monitoring and control of networked lighting.",
      "Wrote unit and integration tests with React Testing Library and Jest, end-to-end tests with Playwright, and cross-platform mobile UI tests with Appium.",
    ],
    tags: ["React 19", "TypeScript", "Module Federation", "Tailwind v4", "React Aria", "Docker", "Jenkins"],
  },
  {
    company: "TechwareLab",
    location: "Cochin, India",
    role: "Junior Frontend Developer",
    period: "07/2021 – 12/2022",
    project: "",
    highlights: [],
    earlier: [
      "Built a recruiting portal in Next.js with server-side rendering for faster page loads and better SEO.",
      "Developed a hotel booking management system from scratch, including the login and user profile modules.",
      "Built reusable UI components with MUI and documented them in Storybook for consistent use across screens.",
      "Worked on UI development and testing for an ERP system for an educational institution, using React Testing Library, Jest and Playwright.",
    ],
    tags: ["Next.js", "MUI", "Storybook", "Jest", "Playwright"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS/SCSS", "Tailwind CSS", "React Aria", "MUI", "Storybook"],
  },
  {
    group: "Architecture",
    items: ["Webpack 5 Module Federation", "Single-spa", "Micro-frontends", "Design systems"],
  },
  {
    group: "Testing",
    items: ["React Testing Library", "Jest", "Playwright", "Appium"],
  },
  {
    group: "Data",
    items: ["REST", "RTK Query", "Axios", "GraphQL", "Apollo Client"],
  },
  {
    group: "Tools",
    items: ["Git", "GitHub", "GitLab", "Docker", "Jenkins", "Azure DevOps", "Postman", "Swagger", "ESLint", "Figma", "ClickUp"],
  },
];

export const education = {
  school: "Rajagiri School of Engineering and Technology",
  location: "Kerala, India",
  degree: "Bachelor of Technology in Information Technology",
  detail: "CGPA: 8.23",
  period: "06/2021",
};

export const timeline = [
  { date: "JUN 1999", title: "Hello world!", desc: "From Kochi, India, born and raised.", icon: "cake" },
  { date: "MAY 2017", title: "Higher Secondary", desc: "Finished high school in the computer science stream. \"Hello world!\" looked interesting.", icon: "school" },
  { date: "JUN 2021", title: "B.Tech in Information Technology", desc: "Graduated from Rajagiri School of Engineering and Technology with a CGPA of 8.23.", icon: "grad" },
  { date: "JUL 2021", title: "Junior Frontend Developer at TechwareLab", desc: "Kicked off my professional journey: a Next.js recruiting portal, a hotel booking system built from scratch, a Storybook-documented MUI component library and testing for an ERP system.", icon: "js" },
  { date: "JAN 2023", title: "Senior Software Engineer at Kalkitech", desc: "Moved into architecture-level frontend work: Single-spa micro-frontends, BACnet/IP lighting integrations and a full testing pyramid with Jest, Playwright and Appium.", icon: "react" },
  { date: "NOW", title: "Kalki.io EIOT Platform", desc: "Building Module Federation micro-frontends, a shared platform layer and a React 19 + React Aria + Tailwind v4 design system, shipped via Docker and Jenkins.", icon: "layers" },
  { date: "NOV 2026", title: "Portfolio revamp", desc: "A fresh look and up-to-date content, ready for new challenges and opportunities.", icon: "web" },
];

export type TreeNode = { name: string; children?: TreeNode[] };

export const techTree: TreeNode = {
  name: "Akshay",
  children: [
    {
      name: "Frontend",
      children: [
        { name: "React", children: [{ name: "Next.js" }, { name: "React Aria" }, { name: "Storybook" }] },
        { name: "Languages", children: [{ name: "TypeScript" }, { name: "JavaScript" }, { name: "HTML" }] },
        { name: "Styling", children: [{ name: "Tailwind CSS" }, { name: "CSS/SCSS" }, { name: "MUI" }] },
      ],
    },
    {
      name: "Architecture",
      children: [
        { name: "Micro-frontends", children: [{ name: "Webpack 5 Module Federation" }, { name: "Single-spa" }] },
        { name: "Design systems" },
      ],
    },
    {
      name: "Testing",
      children: [
        { name: "Unit & integration", children: [{ name: "React Testing Library" }, { name: "Jest" }] },
        { name: "End-to-end", children: [{ name: "Playwright" }] },
        { name: "Mobile", children: [{ name: "Appium" }] },
      ],
    },
    {
      name: "Data",
      children: [
        { name: "REST", children: [{ name: "Axios" }, { name: "RTK Query" }] },
        { name: "GraphQL", children: [{ name: "Apollo Client" }] },
      ],
    },
    {
      name: "Tools",
      children: [
        { name: "Version control", children: [{ name: "Git" }, { name: "GitHub" }, { name: "GitLab" }] },
        { name: "CI/CD & containers", children: [{ name: "Docker" }, { name: "Jenkins" }, { name: "Azure DevOps" }] },
        { name: "API & design", children: [{ name: "Postman" }, { name: "Swagger" }, { name: "Figma" }] },
        { name: "Quality & planning", children: [{ name: "ESLint" }, { name: "ClickUp" }] },
      ],
    },
  ],
};
