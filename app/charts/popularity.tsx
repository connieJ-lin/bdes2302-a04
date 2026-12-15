import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function PopularityChart() {
  return (
    <Card className="flex flex-col text-center">
      <CardHeader>
        <CardTitle>Worldwide Popularity</CardTitle>
        <CardDescription>
          Showing engagement levels for the last 6 months
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>lore ipsum dolor sit amet</p>
      </CardContent>
    </Card>
  )
}
