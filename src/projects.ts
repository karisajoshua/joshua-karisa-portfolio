export type Project = {
  id: string;
  name: string;
  category: string;
  title: string;
  description: string;
  challenge: string;
  audience: string;
  approach: string;
  delivery: string;
  evidence: string;
  role: string;
  status: "Client project" | "Portfolio demonstration" | "In development";
  context: string;
  result: string;
  decisions: { title: string; text: string }[];
  outputs: string[];
  links: { label: string; url: string; note: string }[];
  url?: string;
  source?: string;
  sourceLabel?: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
};

export const projects: Project[] = [
  {
    id: "barakaz",
    name: "Barakaz",
    category: "Platform onboarding · Knowledge transfer",
    title: "Making complex systems feel simple.",
    description:
      "Role-based learning, practical documentation and training for an international marketplace team.",
    challenge:
      "Help people with different responsibilities learn to operate the same complex marketplace.",
    audience: "Merchants, administrators and international operations teams.",
    approach:
      "Role-based orientation, task-focused walkthroughs and technical documentation.",
    delivery:
      "Platform development, a documentation hub, Vendor Academy guides and Canadian team training.",
    evidence:
      "The live documentation hub, Vendor Academy and product-listing tutorial can be inspected below. Public pages distinguish source-reviewed implementation from production-tested behaviour. Training impact has not been quantified here.",
    role: "Platform development, learning resources, technical documentation & team training",
    status: "Client project",
    context:
      "A marketplace brings together customers, vendors, support staff and technical teams. A single general manual makes it harder for each audience to find the task they need. I brought platform engineering, documentation and team training together around those responsibilities.",
    result:
      "The project has a public, role-based knowledge hub with task tutorials, reference guides and operating procedures. I also prepared documentation and trained the Canadian operations team. Completion and performance-improvement figures are not presented without measurement data.",
    decisions: [
      {
        title: "Organise around the person.",
        text: "Separate customer help, Vendor Academy, developer documentation and operations so each audience has a clear starting point.",
      },
      {
        title: "Teach the task, then support the work.",
        text: "Pair step-by-step guidance with prerequisites and quality checks. The product-listing tutorial connects category, content, stock, media and package details to the listing task.",
      },
      {
        title: "Make evidence visible.",
        text: "Distinguish source-reviewed features, observed behaviour and production-tested workflows so documentation remains useful as the platform evolves.",
      },
    ],
    outputs: [
      "Role-based documentation architecture",
      "Vendor product-listing tutorial",
      "Operational and technical reference guides",
      "Canadian operations team knowledge transfer",
    ],
    links: [
      {
        label: "Open the documentation hub",
        url: "https://barakaz-docs.vercel.app/",
        note: "Public project evidence",
      },
      {
        label: "Read the product-listing tutorial",
        url: "https://barakaz-docs.vercel.app/vendors/product-listing-tutorial",
        note: "Task-based instructional resource",
      },
      {
        label: "Visit the marketplace",
        url: "https://barakaz.com/",
        note: "Live platform",
      },
    ],
    url: "https://barakaz.com/",
    source: "https://barakaz-docs.vercel.app/",
    sourceLabel: "Explore the documentation",
    image: "/images/barakaz-platform.webp",
    imageAlt:
      "The live Barakaz marketplace with product navigation and category cards.",
    imageCaption: "Live marketplace · Public platform preview",
  },
  {
    id: "shazmeen",
    name: "Shazmeen Bank",
    category: "Course architecture · Learning experience",
    title: "A clearer path through digital learning.",
    description:
      "A structured course platform connecting modules, video lessons and supporting workbooks.",
    challenge:
      "Organise educational content into a clear digital course experience for learners and content administrators.",
    audience: "Online course participants and content administrators.",
    approach: "Course, module and lesson hierarchy with clear navigation.",
    delivery:
      "Learning platform development, course navigation, video integration, downloadable resources and content administration.",
    evidence:
      "The public catalogue is available below. Public source files document the learner player and curriculum editor. These demonstrate implementation; they do not establish learning outcomes or confirm every feature through a signed-in production test.",
    role: "Course architecture, learning experience design & platform development",
    status: "Client project",
    context:
      "Courses need more than a page of videos. Learners need a clear sequence and access to the resource for the lesson they are studying, while administrators need a manageable way to organise and publish content.",
    result:
      "The platform connects courses, modules, lessons and resources. Its learner-player implementation supports lesson navigation, Vimeo or Loom video, completion controls and lesson downloads. Its editor supports module and lesson organisation. Published impact figures are not claimed.",
    decisions: [
      {
        title: "Make the structure visible.",
        text: "Use a course → module → lesson → resource hierarchy, with the curriculum beside the selected lesson.",
      },
      {
        title: "Keep support in context.",
        text: "Associate workbooks, slides and attachments with their lesson rather than placing every resource in one undifferentiated library.",
      },
      {
        title: "Design for the people publishing.",
        text: "Provide a curriculum editor with ordering, draft and publish controls, lesson media and resource management.",
      },
    ],
    outputs: [
      "Course and module architecture",
      "Responsive learner player",
      "Lesson video and resource integration",
      "Curriculum administration interface",
    ],
    links: [
      {
        label: "Explore the course catalogue",
        url: "https://www.shazmeenbank.com/courses",
        note: "Live public catalogue",
      },
      {
        label: "Inspect the learner-player implementation",
        url: "https://github.com/karisajoshua/shazmeenbank/blob/main/src/components/dashboard/CoursePlayer.tsx",
        note: "Public source evidence",
      },
      {
        label: "Inspect the curriculum editor",
        url: "https://github.com/karisajoshua/shazmeenbank/blob/main/src/components/admin/courses/CourseContentEditor.tsx",
        note: "Public source evidence",
      },
    ],
    url: "https://www.shazmeenbank.com/",
    source: "https://www.shazmeenbank.com/courses",
    sourceLabel: "Explore the course catalogue",
    image: "/images/shazmeen-courses.webp",
    imageAlt:
      "Shazmeen Bank’s live course catalogue showing the masterclass, learning format and outcomes.",
    imageCaption: "Live course catalogue · Public platform preview",
  },
  {
    id: "zest",
    name: "Zest Insurance Agency",
    category: "Workplace learning · Software practice",
    title: "From watching to independent practice.",
    description:
      "An original Watch–Try–Test demonstration of procedural software learning.",
    challenge:
      "Demonstrate how a software procedure can move from explanation to guided and independent practice.",
    audience: "Employees learning a new operational workflow.",
    approach:
      "Show the procedure, scaffold practice and assess the same task without step-by-step hints.",
    delivery:
      "A working, browser-based procedural learning demonstration using a fictional service desk.",
    evidence:
      "The activity below is an original portfolio demonstration inspired by workplace software training. It is not a recording of Zest’s system or evidence of completed Zest employee training. It was built as a web interaction, not exported from Articulate Storyline.",
    role: "Instructional design, interaction design & frontend development",
    status: "Portfolio demonstration",
    context:
      "The original Zest case-study direction proposed a Watch–Try–Test simulation. This independent demonstration makes that learning pattern tangible through a small fictional workflow: categorise, prioritise and assign a service request.",
    result:
      "Recruiters can inspect the complete learning interaction: a worked example, guided practice with targeted feedback, and an independent task check. Client training outcomes are not inferred from this demonstration.",
    decisions: [
      {
        title: "Keep the task consistent.",
        text: "Use the same scenario and interface across all three modes, allowing attention to shift from observation to performance.",
      },
      {
        title: "Fade the guidance.",
        text: "Explain each decision in Watch, guide one field at a time in Try, then remove the step-by-step prompts in Test.",
      },
      {
        title: "Check the performance.",
        text: "Assess all three routing decisions. If the task is incomplete, identify the fields to review and allow another attempt.",
      },
    ],
    outputs: [
      "Worked software example",
      "Guided procedural practice",
      "Independent task assessment",
      "Accessible feedback and restart controls",
    ],
    links: [],
  },
  {
    id: "sstc",
    name: "SSTC",
    category: "Digital skills · Curriculum development",
    title: "Digital skills, built around doing.",
    description:
      "A digital-skills programme in development, with an illustrative curriculum preview.",
    challenge:
      "Develop practical digital-skills course materials with a clear link between outcomes, activities and assessment.",
    audience: "Learners building practical digital skills.",
    approach:
      "Begin with a useful digital task, define the evidence of learning and design practice around it.",
    delivery:
      "Programme and course materials are in development. The sample below illustrates a possible learning sequence.",
    evidence:
      "SSTC’s digital-skills materials are still under development, as confirmed by Joshua. The interactive sequence and downloadable sample are original development examples, not a final syllabus or evidence of delivered training.",
    role: "Digital-skills curriculum and learning-material development",
    status: "In development",
    context:
      "The programme focuses on digital skills. This development preview shows how a brief can progress into a digital asset, then into reviewed work that a learner can explain and present.",
    result:
      "A complete illustrative sequence is available for review, including learner outcomes, activities, evidence and assessment checks. Final programme scope, delivered materials and learner outcomes will depend on the course’s development.",
    decisions: [
      {
        title: "Begin with a practical deliverable.",
        text: "Use a fictional small-business brief to give each activity a purpose and a visible result.",
      },
      {
        title: "Connect creation with judgement.",
        text: "Make accuracy, readability, accessibility and permissions part of reviewing digital content, including AI-assisted work.",
      },
      {
        title: "Assess the work and the reasoning.",
        text: "Ask learners to present both their revised asset and the choices they made, using a brief assessment checklist.",
      },
    ],
    outputs: [
      "Draft learning outcomes",
      "Illustrative module sequence",
      "Practice and assessment examples",
      "Downloadable curriculum sample",
    ],
    links: [],
  },
];
