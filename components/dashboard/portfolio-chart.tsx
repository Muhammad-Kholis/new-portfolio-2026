"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { uiDictionary } from "@/data/i18n"
import { monthlyOutputData } from "@/data/projects"
import { useLanguage } from "@/components/language-provider"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"

const chartConfig = {
  it: {
    label: "IT & Dev",
    color: "var(--chart-1)",
  },
  design: {
    label: "Design",
    color: "var(--chart-2)",
  },
  media: {
    label: "Photo & Video",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig

export function PortfolioChart() {
  const { t } = useLanguage()
  const [range, setRange] = React.useState<"3m" | "6m">("6m")

  const filteredData =
    range === "3m" ? monthlyOutputData.slice(-3) : monthlyOutputData

  return (
    <Card>
      <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle className="text-base">
            {t(uiDictionary.dashboard.chartTitle)}
          </CardTitle>
          <CardDescription className="text-xs">
            {t(uiDictionary.dashboard.chartSubtitle)}
          </CardDescription>
        </div>

        <div className="inline-flex rounded-lg border border-border bg-muted/40 p-0.5">
          {(["3m", "6m"] as const).map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setRange(opt)}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                range === opt
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {opt === "3m" ? "3M" : "6M"}
            </button>
          ))}
        </div>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig} className="h-[240px] w-full">
          <AreaChart data={filteredData}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value: string) => {
                const [, month] = value.split("-")
                const names = [
                  "Jan",
                  "Feb",
                  "Mar",
                  "Apr",
                  "May",
                  "Jun",
                  "Jul",
                  "Aug",
                  "Sep",
                  "Oct",
                  "Nov",
                  "Dec",
                ]
                return names[Number(month) - 1] ?? value
              }}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Area
              dataKey="media"
              type="monotone"
              fill="var(--color-media)"
              fillOpacity={0.2}
              stroke="var(--color-media)"
              strokeWidth={2}
            />
            <Area
              dataKey="design"
              type="monotone"
              fill="var(--color-design)"
              fillOpacity={0.2}
              stroke="var(--color-design)"
              strokeWidth={2}
            />
            <Area
              dataKey="it"
              type="monotone"
              fill="var(--color-it)"
              fillOpacity={0.25}
              stroke="var(--color-it)"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
