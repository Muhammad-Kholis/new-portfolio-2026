import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { activityList } from "@/data/activity"
import { ActivityDetailView } from "@/components/activity/activity-detail-view"

interface ActivityDetailPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return activityList.map((item) => ({
    id: item.id,
  }))
}

export async function generateMetadata({
  params,
}: ActivityDetailPageProps): Promise<Metadata> {
  const { id } = await params
  const activity = activityList.find((item) => item.id === id)
  if (!activity) return { title: "Activity Not Found" }

  return {
    title: activity.title.en,
    description: activity.description.en,
    alternates: {
      canonical: `/activity/${activity.id}`,
    },
    openGraph: {
      title: `${activity.title.en} — Muhammad Kholis`,
      description: activity.description.en,
      url: `/activity/${activity.id}`,
      type: "article",
    },
  }
}

export default async function ActivityDetailPage({
  params,
}: ActivityDetailPageProps) {
  const { id } = await params
  const index = activityList.findIndex((item) => item.id === id)
  if (index === -1) notFound()

  const activity = activityList[index]
  const prevActivity = index > 0 ? activityList[index - 1] : null
  const nextActivity =
    index < activityList.length - 1 ? activityList[index + 1] : null

  return (
    <ActivityDetailView
      activity={activity}
      prevActivity={prevActivity}
      nextActivity={nextActivity}
    />
  )
}
