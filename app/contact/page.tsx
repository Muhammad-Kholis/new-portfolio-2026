import type { Metadata } from "next"
import { ContactView } from "@/components/contact/contact-view"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a project inquiry or connect across GitHub, LinkedIn, Instagram, YouTube, and Behance.",
}

export default function ContactPage() {
  return <ContactView />
}
