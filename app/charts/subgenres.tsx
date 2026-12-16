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

export const description = "A donut chart"

const chartData = [
  { genre: "farm", rank: 275, fill: "#5CBDE9" },
  { genre: "social", rank: 200, fill: "#F1A049" },
  { genre: "decor", rank: 187, fill: "#B97CF7" },
  { genre: "manage", rank: 173, fill: "#EC6040" },
  { genre: "narrative", rank: 90, fill: "#86D347" },
]

const chartConfig = {
  rank: {
    label: "Visitors",
  },
  farm: {
    label: "Farming & Life Sims",
    color: "#5CBDE9",
  },
  social: {
    label: "Social & Town-Building",
    color: "#F1A049",
  },
  decor: {
    label: "Decorating",
    color: "#B97CF7",
  },
  manage: {
    label: "Management Sims",
    color: "#EC6040",
  },
  narrative: {
    label: "Narrative & Slice-of-Life",
    color: "#86D347",
  },
} satisfies ChartConfig

export function SubgenresChart() {
  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Subgenres in the Cozy Games "Genre"</CardTitle>
        <CardDescription>Cozy games technically isn't a genre. It's more of a catch-all term for games with a certain appeal, and is mostly subjective.</CardDescription>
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
            <Pie
              data={chartData}
              dataKey="rank"
              nameKey="genre"
              innerRadius={60}
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
