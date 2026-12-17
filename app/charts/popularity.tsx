"use client"

import { Chart } from "react-google-charts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const data = [
  ["Country", "Popularity"],
  [{ v: "SH", f: "St. Helena, Ascension & Tristan da Cunha" }, 100],
  [{ v: "US", f: "United States" }, 92],
  [{ v: "PH", f: "Philippines" }, 82],
  [{ v: "CA", f: "Canada" }, 98],
  [{ v: "SG", f: "Singapore" }, 81],
  [{ v: "AU", f: "Australia" }, 77],
  [{ v: "GB", f: "United Kingdom" }, 70],
  [{ v: "NL", f: "Netherlands" }, 75],
  [{ v: "NZ", f: "New Zealand" }, 69],
  [{ v: "CN", f: "China" }, 67],
  [{ v: "NO", f: "Norway" }, 61],
  [{ v: "DE", f: "Germany" }, 59],
  [{ v: "DK", f: "Denmark" }, 57],
  [{ v: "PT", f: "Portugal" }, 56],
  [{ v: "SE", f: "Sweden" }, 56],
  [{ v: "FI", f: "Finland" }, 49],
  [{ v: "AT", f: "Austria" }, 46],
  [{ v: "IE", f: "Ireland" }, 44],
  [{ v: "BE", f: "Belgium" }, 42],
  [{ v: "ES", f: "Spain" }, 42],
  [{ v: "LT", f: "Lithuania" }, 40],
  [{ v: "HU", f: "Hungary" }, 38],
  [{ v: "CH", f: "Switzerland" }, 37],
]

const options = {
  colorAxis: { colors: ["#dbc6f1", "#B97CF7", "#8225df"] }, // Tailwind blue-100 -> blue-500 -> blue-700
  backgroundColor: "transparent",
  datalessRegionColor: "#dcc1b4", // Tailwind slate-100
  defaultColor: "#f1f5f9",
  legend: { textStyle: { color: "#8b8864", fontSize: 12 } },
}

export function PopularityChart() {
  return (
    <Card className="flex flex-col text-center">
      <CardHeader>
        <CardTitle>Worldwide Popularity</CardTitle>
        <CardDescription>
          Worldwide engagement levels for the last 5 years
        </CardDescription>
      </CardHeader>
      <CardContent className="flex justify-center">
        <div className="w-full max-w-3xl">
          <Chart
            chartType="GeoChart"
            width="100%"
            height="350px"
            data={data}
            options={options}
          />
        </div>
      </CardContent>
    </Card>
  )
}

