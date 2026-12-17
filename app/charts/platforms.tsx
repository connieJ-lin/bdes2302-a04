"use client"

import { TrendingUp } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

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
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

export const description = "A stacked bar chart with a legend"

const chartData = [
  { year: "2021", switch: 9, playstation: 0, steam: 2, xbox: 3, mobile: 0 },
  { year: "2022", switch: 19, playstation: 3, steam: 18, xbox: 7, mobile: 2 },
  { year: "2023", switch: 22, playstation: 12, steam: 19, xbox: 11, mobile: 9 },
  { year: "2024", switch: 31, playstation: 20, steam: 28, xbox: 17, mobile: 15 },
  { year: "2025", switch: 40, playstation: 29, steam: 37, xbox: 24, mobile: 21 },
  { year: "2026", switch: 48, playstation: 35, steam: 45, xbox: 30, mobile: 27 },
]

const chartConfig = {
  switch: {
    label: "Switch",
    color: "var(--chart-1)",
  },
   playstation: {
    label: "PlayStation",
    color: "var(--chart-2)",
  },
  steam: {
    label: "Steam",
    color: "var(--chart-3)",
  },
  xbox: {
    label: "Xbox",
    color: "var(--chart-4)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--chart-5)",
  },
} satisfies ChartConfig

export function PlatformsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Most Popular Platforms</CardTitle>
        <CardDescription>From 2021 to 2026</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="year"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar
              dataKey="switch"
              stackId="a"
              fill="var(--color-switch)"
              radius={[0, 0, 4, 4]}
            />
            <Bar
              dataKey="playstation"
              stackId="a"
              fill="var(--color-playstation)"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="xbox"
              stackId="a"
              fill="var(--color-xbox)"
              radius={[4, 4, 0, 0]}
            /><Bar
              dataKey="mobile"
              stackId="a"
              fill="var(--color-mobile)"
              radius={[4, 4, 0, 0]}
            /><Bar
              dataKey="steam"
              stackId="a"
              fill="var(--color-steam)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 leading-none font-medium">
          Switch seems to take the lead! <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Cozy games feel right at home on the Nintendo Switch because you can curl up and play them in handheld mode, a few relaxed minutes at a time, and Nintendo's own Animal Crossing: New Horizons helped make the console the go-to place for cozy games.
        </div>
      </CardFooter>
    </Card>
  )
}
