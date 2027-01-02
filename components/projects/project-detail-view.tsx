"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import {
  IconArrowLeft,
  IconArrowRight,
  IconBrandFigma,
  IconBrandGithub,
  IconBrandGooglePlay,
  IconCamera,
  IconExternalLink,
  IconZoomIn,
} from "@tabler/icons-react"

import { uiDictionary } from "@/data/i18n"
import {
  getProjectCategorySlug,
  getProjectHref,
  type Project,
} from "@/data/projects"
import { useLanguage } from "@/components/language-provider"
import {
  LightboxGallery,
  LightboxModal,
} from "@/components/projects/lightbox-gallery"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface ProjectDetailViewProps {
  project: Project
  prevProject: Project | null
  nextProject: Project | null
}

export function ProjectDetailView({
  project,
  prevProject,
  nextProject,
}: ProjectDetailViewProps) {
  const { t } = useLanguage()
  const [heroZoomIndex, setHeroZoomIndex] = React.useState<number | null>(null)

  return (
    <article className="space-y-8">
      <div>
        <Link
          href={`/projects/${getProjectCategorySlug(project.discipline)}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <IconArrowLeft className="size-3.5" stroke={1.75} />
          <span>{t(uiDictionary.projects.backToProjects)}</span>
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">
            {t(uiDictionary.disciplines[project.discipline])}
          </Badge>
          <span className="text-xs text-muted-foreground">
            {project.period ? t(project.period) : project.year} • {project.client} • {t(project.role)}
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {t(project.title)}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {t(project.subtitle)}
        </p>

        {/* Action links */}
        {project.discipline === "it" && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {project.liveUrl && (
              <Button
                size="sm"
                className="h-9 px-4 text-xs font-medium"
                render={<a href={project.liveUrl} target="_blank" rel="noreferrer" />}
              >
                <IconExternalLink className="mr-1.5 size-3.5" />
                {t(uiDictionary.projects.liveDemo)}
              </Button>
            )}
            {project.playStoreUrl && (
              <Button
                size="sm"
                className="h-9 px-4 text-xs font-medium"
                render={<a href={project.playStoreUrl} target="_blank" rel="noreferrer" />}
              >
                <IconBrandGooglePlay className="mr-1.5 size-3.5" />
                {t(uiDictionary.projects.playStore)}
                <IconExternalLink className="ml-1.5 size-3.5 opacity-80" />
              </Button>
            )}
            {project.repoUrl && (
              <Button
                size="sm"
                variant="outline"
                className="h-9 px-4 text-xs font-medium"
                render={<a href={project.repoUrl} target="_blank" rel="noreferrer" />}
              >
                <IconBrandGithub className="mr-1.5 size-3.5" />
                {t(uiDictionary.projects.sourceCode)}
              </Button>
            )}
          </div>
        )}

        {project.discipline === "design" && project.figmaUrl && (
          <div className="pt-1">
            <Button
              size="sm"
              variant="outline"
              render={<a href={project.figmaUrl} target="_blank" rel="noreferrer" />}
            >
              <IconBrandFigma className="mr-1.5 size-3.5" />
              {t(uiDictionary.projects.designFile)}
            </Button>
          </div>
        )}
      </header>

      {/* Media Hero: Video Embed or Cover Image */}
      {project.discipline === "editing" || project.discipline === "videography" ? (
        <div className="overflow-hidden rounded-xl border border-border bg-black">
          <div className="aspect-video w-full">
            <iframe
              src={project.videoUrl}
              title={t(project.title)}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      ) : project.discipline === "design" ||
        project.discipline === "photography" ? (
        <>
          <button
            type="button"
            onClick={() => setHeroZoomIndex(0)}
            className="group relative flex w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-xl border border-border bg-muted/30 p-3 transition-colors hover:border-foreground/30"
          >
            <img
              src={project.coverImage}
              alt={t(project.title)}
              className="max-h-[580px] w-auto rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.01]"
            />
            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/90 px-2.5 py-1.5 text-xs font-medium text-foreground shadow-xs backdrop-blur-xs">
              <IconZoomIn className="size-3.5" stroke={1.75} />
              <span>Zoom</span>
            </span>
          </button>

          <LightboxModal
            items={
              project.gallery.length > 0
                ? project.gallery
                : [{ src: project.coverImage, caption: project.title }]
            }
            selectedIndex={heroZoomIndex}
            onSelectIndex={setHeroZoomIndex}
            onClose={() => setHeroZoomIndex(null)}
          />
        </>
      ) : (
        <button
          type="button"
          onClick={() => setHeroZoomIndex(0)}
          className="group relative aspect-[16/9] w-full cursor-zoom-in overflow-hidden rounded-xl border border-border bg-muted"
        >
          <Image
            src={project.coverImage}
            alt={t(project.title)}
            fill
            sizes="(max-width: 1152px) 100vw, 1152px"
            priority
            className="object-cover transition-transform duration-300 group-hover:scale-[1.01]"
          />
          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/90 px-2.5 py-1.5 text-xs font-medium text-foreground opacity-0 shadow-xs backdrop-blur-xs transition-opacity group-hover:opacity-100">
            <IconZoomIn className="size-3.5" stroke={1.75} />
            <span>Zoom</span>
          </span>
        </button>
      )}
      {project.discipline !== "design" &&
        project.discipline !== "photography" &&
        project.discipline !== "editing" &&
        project.discipline !== "videography" && (
          <LightboxModal
            items={[{ src: project.coverImage, caption: project.title }]}
            selectedIndex={heroZoomIndex}
            onSelectIndex={setHeroZoomIndex}
            onClose={() => setHeroZoomIndex(null)}
          />
        )}

      {/* Optional Metrics */}
      {project.metrics && project.metrics.length > 0 && (
        <div className="grid grid-cols-1 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {project.metrics.map((m) => (
            <div key={m.value + m.label.en} className="px-5 py-4">
              <p className="text-xl font-bold text-foreground">{m.value}</p>
              <p className="text-xs text-muted-foreground">{t(m.label)}</p>
            </div>
          ))}
        </div>
      )}

      {/* Overview & Challenge/Solution */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2 rounded-xl border border-border bg-card p-5">
          <h2 className="text-sm font-semibold text-foreground">
            {t(uiDictionary.projects.overview)}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t(project.overview)}
          </p>
        </div>

        <div className="space-y-2 rounded-xl border border-border bg-card p-5">
          <h2 className="text-sm font-semibold text-foreground">
            {t(uiDictionary.projects.challengeSolution)}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t(project.challenge)} {t(project.solution)}
          </p>
        </div>
      </div>

      {/* Discipline-Specific Sections */}
      {project.discipline === "it" && (
        <section className="space-y-5">
          <div className="space-y-4 rounded-xl border border-border bg-card p-5">
            <h2 className="text-sm font-semibold text-foreground">
              {t(uiDictionary.projects.techStack)}
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {t(project.architecture)}
            </p>
          </div>

          {project.videoUrl && (
            <div className="overflow-hidden rounded-xl border border-border bg-black">
              <div className="aspect-video w-full">
                <iframe
                  src={project.videoUrl}
                  title={t(project.title)}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {project.gallery && project.gallery.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-sm font-semibold text-foreground">
                {t(uiDictionary.projects.screenshots)}
              </h2>
              <LightboxGallery
                items={project.gallery}
                carousel={(project.galleryLayout ?? "carousel") === "carousel"}
                columns={2}
              />
              {project.playStoreUrl && (
                <div className="pt-1">
                  <Button
                    size="lg"
                    className="h-12 w-full px-7 text-base font-semibold sm:w-auto"
                    render={<a href={project.playStoreUrl} target="_blank" rel="noreferrer" />}
                  >
                    <IconBrandGooglePlay className="mr-2 size-5" />
                    {t(uiDictionary.projects.playStore)}
                    <IconExternalLink className="ml-2 size-4 opacity-80" />
                  </Button>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {project.discipline === "design" && (
        <section className="space-y-5">
          <div className="rounded-xl border border-border bg-card p-5 space-y-4">
            <h2 className="text-sm font-semibold text-foreground">
              {t(uiDictionary.projects.deliverables)}
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.deliverables.map((item) => (
                <Badge key={item} variant="secondary">
                  {item}
                </Badge>
              ))}
            </div>
            <div className="flex items-center gap-2 pt-1">
              {project.palette.map((hex) => (
                <div key={hex} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span
                    className="size-4 rounded-full border border-border"
                    style={{ backgroundColor: hex }}
                  />
                  <span className="font-mono text-[11px]">{hex}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-foreground">
              {t(uiDictionary.projects.gallery)}
            </h2>
            <LightboxGallery items={project.gallery} contain feed />
          </div>
        </section>
      )}

      {project.discipline === "photography" && (
        <section className="space-y-5">
          <div className="rounded-xl border border-border bg-card p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <IconCamera className="size-4 text-muted-foreground" />
              <h2>{t(uiDictionary.projects.cameraExif)}</h2>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
              <div>
                <p className="text-muted-foreground">Camera</p>
                <p className="font-medium text-foreground">{project.exif.camera}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Lens</p>
                <p className="font-medium text-foreground">{project.exif.lens}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Focal Length</p>
                <p className="font-medium text-foreground">{project.exif.focalLength}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Aperture</p>
                <p className="font-medium text-foreground">{project.exif.aperture}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Shutter Speed</p>
                <p className="font-medium text-foreground">{project.exif.shutterSpeed}</p>
              </div>
              <div>
                <p className="text-muted-foreground">ISO</p>
                <p className="font-medium text-foreground">{project.exif.iso}</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-foreground">
              {t(uiDictionary.projects.gallery)}
            </h2>
            <LightboxGallery items={project.gallery} contain feed />
          </div>
        </section>
      )}

      {(project.discipline === "editing" || project.discipline === "videography") && (
        <section className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h2 className="text-sm font-semibold text-foreground">
            {t(uiDictionary.projects.productionInfo)}
          </h2>
          <div className="grid grid-cols-2 gap-4 text-xs sm:grid-cols-4">
            <div>
              <p className="text-muted-foreground">Duration</p>
              <p className="font-medium text-foreground">{project.duration}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Aspect Ratio</p>
              <p className="font-medium text-foreground">{project.aspectRatio}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Software</p>
              <p className="font-medium text-foreground">{project.software.join(", ")}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Gear</p>
              <p className="font-medium text-foreground">{project.gear.join(", ")}</p>
            </div>
          </div>
        </section>
      )}

      {/* Prev / Next Navigation */}
      <nav className="grid grid-cols-1 gap-3 border-t border-border pt-6 sm:grid-cols-2">
        {prevProject ? (
          <Link
            href={getProjectHref(prevProject)}
            className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-foreground/30"
          >
            <IconArrowLeft className="size-4 shrink-0 text-muted-foreground" />
            <div className="min-w-0">
              <p className="text-[11px] text-muted-foreground">
                {t(uiDictionary.projects.previousProject)}
              </p>
              <p className="truncate text-sm font-medium text-foreground">
                {t(prevProject.title)}
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextProject && (
          <Link
            href={getProjectHref(nextProject)}
            className="flex items-center justify-end gap-3 rounded-xl border border-border bg-card p-4 text-right transition-colors hover:border-foreground/30"
          >
            <div className="min-w-0">
              <p className="text-[11px] text-muted-foreground">
                {t(uiDictionary.projects.nextProject)}
              </p>
              <p className="truncate text-sm font-medium text-foreground">
                {t(nextProject.title)}
              </p>
            </div>
            <IconArrowRight className="size-4 shrink-0 text-muted-foreground" />
          </Link>
        )}
      </nav>
    </article>
  )
}
