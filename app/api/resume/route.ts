import { NextRequest, NextResponse } from "next/server"

const GITHUB_RESUME_URLS = {
  en: "https://raw.githubusercontent.com/TissuGalon/resume/main/build/resume-eng.pdf",
  id: "https://raw.githubusercontent.com/TissuGalon/resume/main/build/resume-id.pdf",
} as const

const FALLBACK_PATHS = {
  en: "/resume-eng.pdf",
  id: "/resume-id.pdf",
} as const

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const langParam = searchParams.get("lang")?.toLowerCase()
  const lang = langParam === "id" ? "id" : "en"
  const isDownload =
    searchParams.get("download") === "1" ||
    searchParams.get("download") === "true"

  const sourceUrl = GITHUB_RESUME_URLS[lang]
  const filename =
    lang === "id"
      ? "Resume-Muhammad-Kholis-ID.pdf"
      : "Resume-Muhammad-Kholis-EN.pdf"

  try {
    const response = await fetch(sourceUrl, {
      next: { revalidate: 300 },
    })

    if (!response.ok) {
      return NextResponse.redirect(
        new URL(FALLBACK_PATHS[lang], request.url),
        307
      )
    }

    const pdfBuffer = await response.arrayBuffer()
    const disposition = isDownload ? "attachment" : "inline"

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${disposition}; filename="${filename}"`,
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
      },
    })
  } catch {
    return NextResponse.redirect(
      new URL(FALLBACK_PATHS[lang], request.url),
      307
    )
  }
}
