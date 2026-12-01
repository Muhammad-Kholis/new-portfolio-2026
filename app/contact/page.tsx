import type { Metadata } from "next"
import { ContactView } from "@/components/contact/contact-view"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a project inquiry or connect with Muhammad Kholis across GitHub, LinkedIn, Instagram, and Email.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — Muhammad Kholis",
    description:
      "Send a project inquiry or connect across GitHub, LinkedIn, Instagram, and Email.",
    url: "/contact",
  },
}

export default function ContactPage() {
  return <ContactView />
}
