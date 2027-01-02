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
    id: "languages-frameworks",
    group: "it",
    title: {
      en: "LANGUAGES & FRAMEWORKS",
      id: "BAHASA & FRAMEWORK",
    },
    items: [
      { name: "TypeScript / JS", iconKey: "typescript" },
      { name: "Golang", iconKey: "nodejs" },
      { name: "Rust", iconKey: "nodejs" },
      { name: "Flutter & Dart", iconKey: "react" },
      { name: "Next.js & React", iconKey: "nextjs" },
      { name: "Tauri", iconKey: "react" },
      { name: "PHP & Python", iconKey: "laravel" },
    ],
  },
  {
    id: "backend-infra",
    group: "it",
    title: {
      en: "BACKEND, DATABASE & INFRA",
      id: "BACKEND, DATABASE & INFRA",
    },
    items: [
      { name: "REST API", iconKey: "nodejs" },
      { name: "PostgreSQL / SQL", iconKey: "postgresql" },
      { name: "SQLite", iconKey: "postgresql" },
      { name: "Supabase", iconKey: "postgresql" },
      { name: "Firebase", iconKey: "redis" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "Docker", iconKey: "docker" },
      { name: "Git & GitHub", iconKey: "git" },
    ],
  },
  {
    id: "design-visual",
    group: "design",
    title: {
      en: "UI/UX & CREATIVE TOOLS",
      id: "ALAT DESAIN & KREATIF",
    },
    items: [
      { name: "Figma", iconKey: "figma" },
      { name: "Adobe Photoshop", iconKey: "photoshop" },
      { name: "Blender", iconKey: "blender" },
      { name: "Canva", iconKey: "canva" },
      { name: "Android Studio", iconKey: "linux" },
      { name: "HTML / CSS", iconKey: "tailwind" },
    ],
  },
  {
    id: "photo-editing",
    group: "photo-video",
    title: {
      en: "PHOTOGRAPHY & VIDEO EDITING",
      id: "FOTOGRAFI & VIDEO EDITING",
    },
    items: [
      { name: "Canon EOS 250D", iconKey: "camera" },
      { name: "50.0 mm Lens", iconKey: "lightroom" },
      { name: "Lightroom Web", iconKey: "lightroom" },
      { name: "Premiere Pro", iconKey: "premiere" },
      { name: "CapCut", iconKey: "capcut" },
      { name: "DaVinci Resolve", iconKey: "davinci" },
    ],
  },
]
