"use client"

import { TrendingUp } from "lucide-react"
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts"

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

export const description = "A radar chart"

const chartData = [
  { trait: "Humanism", score: 5.87 },
  { trait: "Faith in Humanity", score: 4.81 },
  { trait: "Machiavellianism", score: 3.6 },
  { trait: "Narcissism", score: 3.19 },
  { trait: "Psychopathy", score: 2.42 },
]

const chartConfig = {
  score: {
    label: "Score",
    color: "#B97CF7",
  },
} satisfies ChartConfig

export function PersonalitiesChart() {
  return (
    <Card>
      <CardHeader className="items-center pb-4">
        <CardTitle>Player Personalities</CardTitle>
        <CardDescription>
          Based on a 2025 study, researchers measured light and dark triad traits in cozy gamers.
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[360px] text-[10pt]"
        >
          <RadarChart data={chartData}>
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <PolarAngleAxis dataKey="trait" />
            <PolarGrid />
            <Radar
              dataKey="score"
              fill="#B97CF7"
              fillOpacity={0.6}
            />
          </RadarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
