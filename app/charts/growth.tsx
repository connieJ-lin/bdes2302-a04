"use client"

import { TrendingUp } from "lucide-react"
import { CartesianGrid, Line, LineChart, XAxis } from "recharts"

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

export const description = "A multiple line chart"

const chartData = [
  { year: "'20", cozy: 4, casual: 9, relaxing: 6},
  
  { year: "'22", cozy: 12, casual: 12, relaxing: 8 },
  { year: "'23", cozy: 16, casual: 15, relaxing: 9 },
  { year: "'24", cozy: 20, casual: 18, relaxing: 10 },
  { year: "'25", cozy: 25, casual: 22, relaxing: 13 },
]

const chartConfig = {
  cozy: {
    label: "Cozy",
    color: "var(--chart-1)",
  },

relaxing: {
    label: "Relaxing",
    color: "var(--chart-2)",
  },

  casual: {
    label: "Casual",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig

export function GrowthChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Growth of Cozy Gaming</CardTitle>
        <CardDescription>2021 to 2025</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="year"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
           
           <Line
              dataKey="cozy"
              type="monotone"
              stroke="var(--color-cozy)"
              strokeWidth={2}
              dot={false}
            />
           
            <Line
              dataKey="casual"
              type="monotone"
              stroke="var(--color-casual)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey="relaxing"
              type="monotone"
              stroke="var(--color-relaxing)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 leading-none font-medium">
              When it became popular? 
            </div>
            <div className="flex items-center gap-2 leading-none text-muted-foreground">
              The genre took off during the 2020 lockdowns, when lots of people wanted somewhere safe and soothing to escape to, and it has kept growing since.
            </div>
            <div>Terms associated with cozy gaming include relaxing and casual.</div>
          </div>
        </div>
      </CardFooter>
    </Card>
  )
}
