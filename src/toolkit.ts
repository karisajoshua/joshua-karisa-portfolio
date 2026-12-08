type Tool = { name: string; logo?: string; wide?: boolean };
type ToolGroup = { name: string; detail?: string; tools?: Tool[] };

export const toolkit: ToolGroup[] = [
  {
    name: "Learning design",
    detail: "Needs analysis · ADDIE · Curriculum architecture",
  },
  {
    name: "Authoring & media",
    detail: "Current practice: Storyline 360 and Camtasia",
    tools: [
      { name: "Storyline 360", logo: "articulate.svg", wide: true },
      { name: "Camtasia", logo: "camtasia.webp" },
    ],
  },
  {
    name: "Learning technology",
    detail: "Built custom learning platforms · Exploring SCORM and xAPI",
  },
  {
    name: "Design & development",
    tools: [
      { name: "Figma", logo: "figma.svg" },
      { name: "Canva", logo: "canva.svg" },
      { name: "React", logo: "react.svg" },
      { name: "TypeScript", logo: "typescript.svg" },
    ],
  },
  {
    name: "AI & automation",
    tools: [
      { name: "ChatGPT", logo: "openai.svg" },
      { name: "Claude", logo: "claude.svg" },
      { name: "n8n", logo: "n8n.svg" },
    ],
  },
  {
    name: "Data & documentation",
    tools: [
      { name: "Python", logo: "python.svg" },
      { name: "SQL" },
      { name: "Markdown", logo: "markdown.svg" },
      { name: "GitHub", logo: "github.svg" },
    ],
  },
];
