"use client"

import { TrendingUp } from "lucide-react"
import { Pie, PieChart } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

export const description = "A simple pie chart"

const chartData = [
  { motive: "reflection", score: 6.05, fill: "#F7D046" },
  { motive: "agency", score: 5.8, fill: "#3C6EB4 " },
  { motive: "Escapism", score: 5.72, fill: "#5CBDE9" },
  { motive: "ma", score: 5.59, fill: "#F1A049" },
  { motive: "Narrative", score: 5.42, fill: "#EC6040" },
  { motive: "Performance", score: 5.09, fill: "#B97CF7" },
  { motive: "Habit", score: 4.99, fill: "#86D347" },
  { motive: "Pastime", score: 4.58, fill: "#EE824A" },
  { motive: "realization", score: 4.53, fill: "#CB9CF9" },
  { motive: "Social", score: 3.49, fill: "#E8F585" },
]

const chartConfig = {
  score: {
    label: "Score",
  },
  reflection: {
    label: "Self-reflection",
    color: "var(--chart-1)",
  },
  agency: {
    label: "Agency",
    color: "var(--chart-2)",
  },
  Escapism: {
    label: "Escapism",
    color: "var(--chart-3)",
  },
  ma: {
    label: "Meaningful affect",
    color: "var(--chart-4)",
  },
  Narrative: {
    label: "Narrative",
    color: "var(--chart-5)",
  },
  Performance: {
    label: "Performance",
    color: "var(--chart-1)",
  },
  Habit: {
    label: "Habit",
    color: "var(--chart-2)",
  },
  Pastime: {
    label: "Pastime",
    color: "var(--chart-3)",
  },
  realization: {
    label: "Self-realization",
    color: "var(--chart-4)",
  },
  Social: {
    label: "Social",
    color: "var(--chart-5)",
  },
} satisfies ChartConfig

export function MotiveChart() {
  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Player Motivations</CardTitle>
        <CardDescription>The top 10 reasons players reach for cozy games</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[360px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie data={chartData} dataKey="score" nameKey="motive" />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
