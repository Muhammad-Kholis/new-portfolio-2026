import type { LocalizedText } from "./i18n"

export type ToolDisciplineGroup = "it" | "design" | "editing" | "photo-video"

export interface ToolItem {
  name: string
  iconKey: string
}

export interface ToolCategory {
  id: string
  group: ToolDisciplineGroup
  title: LocalizedText
  items: ToolItem[]
}

export const toolCategories: ToolCategory[] = [
  {
    id: "backend-data",
    group: "it",
    title: {
      en: "FRONTEND, BACKEND & DATA",
      id: "FRONTEND, BACKEND & DATA",
    },
    items: [
      { name: "Next.js", iconKey: "nextjs" },
      { name: "React", iconKey: "react" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "Node.js", iconKey: "nodejs" },
      { name: "Laravel", iconKey: "laravel" },
      { name: "PostgreSQL", iconKey: "postgresql" },
    ],
  },
  {
    id: "infra-delivery",
    group: "it",
    title: {
      en: "INFRASTRUCTURE & DELIVERY",
      id: "INFRASTRUKTUR & DELIVERY",
    },
    items: [
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "Docker", iconKey: "docker" },
      { name: "Git & GitHub", iconKey: "git" },
      { name: "Linux", iconKey: "linux" },
      { name: "Redis", iconKey: "redis" },
      { name: "Vercel", iconKey: "vercel" },
    ],
  },
  {
    id: "design-visual",
    group: "design",
    title: {
      en: "DESIGN & VISUAL SYSTEMS",
      id: "DESAIN & SISTEM VISUAL",
    },
    items: [
      { name: "Figma", iconKey: "figma" },
      { name: "Photoshop", iconKey: "photoshop" },
      { name: "Illustrator", iconKey: "illustrator" },
      { name: "Blender", iconKey: "blender" },
      { name: "Canva Pro", iconKey: "canva" },
      { name: "Framer", iconKey: "framer" },
    ],
  },
  {
    id: "editing-motion",
    group: "editing",
    title: {
      en: "VIDEO EDITING & MOTION",
      id: "VIDEO EDITING & MOTION",
    },
    items: [
      { name: "Premiere Pro", iconKey: "premiere" },
      { name: "After Effects", iconKey: "aftereffects" },
      { name: "DaVinci Resolve", iconKey: "davinci" },
      { name: "CapCut Pro", iconKey: "capcut" },
      { name: "Audition", iconKey: "audition" },
      { name: "Frame.io", iconKey: "frameio" },
    ],
  },
  {
    id: "photo-video",
    group: "photo-video",
    title: {
      en: "PHOTOGRAPHY & VIDEOGRAPHY",
      id: "FOTOGRAFI & VIDEOGRAFI",
    },
    items: [
      { name: "Lightroom Classic", iconKey: "lightroom" },
      { name: "Capture One", iconKey: "captureone" },
      { name: "Sony Alpha", iconKey: "camera" },
      { name: "DJI Ronin / Air", iconKey: "drone" },
      { name: "Aputure Lighting", iconKey: "lighting" },
      { name: "Sennheiser Audio", iconKey: "audio" },
    ],
  },
]
