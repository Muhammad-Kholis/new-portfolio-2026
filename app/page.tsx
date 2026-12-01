import { FeaturedProjects } from "@/components/home/featured-projects"
import { HeroSection } from "@/components/home/hero-section"
import { HighlightMetrics } from "@/components/home/highlight-metrics"
import { ToolsMatrix } from "@/components/home/tools-matrix"

export default function HomePage() {
  return (
    <div className="space-y-10">
      <HeroSection />
      <HighlightMetrics />
      <ToolsMatrix />
      <FeaturedProjects />
    </div>
  )
}
