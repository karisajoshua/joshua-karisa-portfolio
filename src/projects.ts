export const projects = [
  {
    id: "barakaz",
    name: "Barakaz",
    category: "Platform onboarding · Knowledge transfer",
    title: "Making complex systems feel simple.",
    description:
      "Role-based learning, practical documentation and training for an international marketplace team.",
    challenge: "Make a complex digital marketplace easier to operate.",
    audience: "Merchants, administrators and international operations teams.",
    approach:
      "Role-based orientation, task-focused walkthroughs and technical documentation.",
    delivery:
      "Platform development, Academy resources and training for the Canadian operations team.",
    evidence:
      "The live marketplace and its public Help Center are available below. The previews show the public platform and support content; internal Academy and training materials are not shown. Measured training outcomes have not been published.",
    url: "https://barakaz.com/",
    source: "https://barakaz.com/help",
    sourceLabel: "Explore the Help Center",
    image: "/images/barakaz-platform.webp",
    imageAlt:
      "The live Barakaz marketplace with product navigation and category cards.",
    imageCaption: "Live marketplace · Public platform preview",
    role: "Learning design, documentation & team training",
  },
  {
    id: "shazmeen",
    name: "Shazmeen Bank",
    category: "Course architecture · Learning experience",
    title: "A clearer path through digital learning.",
    description:
      "A structured course platform connecting modules, video lessons and supporting workbooks.",
    challenge:
      "Organise educational content into a structured digital learning environment.",
    audience: "Online course participants and content administrators.",
    approach: "Course, module and lesson hierarchy with clear navigation.",
    delivery:
      "Learning platform development, multimedia integration and supporting workbook resources.",
    evidence:
      "The public course catalogue is shown here and linked below. Learner areas require access; no private learner information is displayed. Completion and learning-impact data have not been published.",
    url: "https://www.shazmeenbank.com/",
    source: "https://www.shazmeenbank.com/courses",
    sourceLabel: "Explore the course catalogue",
    image: "/images/shazmeen-courses.webp",
    imageAlt:
      "Shazmeen Bank’s live course catalogue showing the masterclass, learning format and outcomes.",
    imageCaption: "Live course catalogue · Public platform preview",
    role: "Course architecture, learning UX & development",
  },
  {
    id: "zest",
    name: "Zest Insurance Agency",
    category: "Workplace performance support",
    title: "Workplace performance support",
    description:
      "Technical workflows and a proposed software training demonstration.",
    challenge: "Simplify complex insurance workflows.",
    audience: "Insurance operations staff.",
    approach: "Task analysis and proposed Watch–Try–Test training.",
    delivery:
      "Software workflow development; instructional simulation presented separately as a portfolio demonstration.",
    evidence:
      "Training implementation and outcomes are not yet verified. The proposed simulation is not presented as completed client training.",
  },
  {
    id: "sstc",
    name: "SSTC",
    category: "Skills-based learning",
    title: "Skills-based learning",
    description: "A proposed competency-based curriculum structure.",
    challenge: "Case study details awaiting confirmation.",
    audience: "To be confirmed.",
    approach: "Proposed competency-based curriculum structure.",
    delivery: "Training deliverables awaiting verification.",
    evidence:
      "Supporting materials and programme details are pending verification.",
  },
];

export type Project = (typeof projects)[number];
