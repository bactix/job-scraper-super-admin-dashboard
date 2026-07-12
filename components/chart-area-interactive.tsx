"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { useIsMobile } from "@/hooks/use-mobile"
import {
  Card,
  CardAction,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group"

export const description = "An interactive area chart"

const chartData = [
  { date: "2026-04-01", newJobs: 222, duplicates: 150 },
  { date: "2026-04-02", newJobs: 97, duplicates: 180 },
  { date: "2026-04-03", newJobs: 167, duplicates: 120 },
  { date: "2026-04-04", newJobs: 242, duplicates: 260 },
  { date: "2026-04-05", newJobs: 373, duplicates: 290 },
  { date: "2026-04-06", newJobs: 301, duplicates: 340 },
  { date: "2026-04-07", newJobs: 245, duplicates: 180 },
  { date: "2026-04-08", newJobs: 409, duplicates: 320 },
  { date: "2026-04-09", newJobs: 59, duplicates: 110 },
  { date: "2026-04-10", newJobs: 261, duplicates: 190 },
  { date: "2026-04-11", newJobs: 327, duplicates: 350 },
  { date: "2026-04-12", newJobs: 292, duplicates: 210 },
  { date: "2026-04-13", newJobs: 342, duplicates: 380 },
  { date: "2026-04-14", newJobs: 137, duplicates: 220 },
  { date: "2026-04-15", newJobs: 120, duplicates: 170 },
  { date: "2026-04-16", newJobs: 138, duplicates: 190 },
  { date: "2026-04-17", newJobs: 446, duplicates: 360 },
  { date: "2026-04-18", newJobs: 364, duplicates: 410 },
  { date: "2026-04-19", newJobs: 243, duplicates: 180 },
  { date: "2026-04-20", newJobs: 89, duplicates: 150 },
  { date: "2026-04-21", newJobs: 137, duplicates: 200 },
  { date: "2026-04-22", newJobs: 224, duplicates: 170 },
  { date: "2026-04-23", newJobs: 138, duplicates: 230 },
  { date: "2026-04-24", newJobs: 387, duplicates: 290 },
  { date: "2026-04-25", newJobs: 215, duplicates: 250 },
  { date: "2026-04-26", newJobs: 75, duplicates: 130 },
  { date: "2026-04-27", newJobs: 383, duplicates: 420 },
  { date: "2026-04-28", newJobs: 122, duplicates: 180 },
  { date: "2026-04-29", newJobs: 315, duplicates: 240 },
  { date: "2026-04-30", newJobs: 454, duplicates: 380 },
  { date: "2026-05-01", newJobs: 165, duplicates: 220 },
  { date: "2026-05-02", newJobs: 293, duplicates: 310 },
  { date: "2026-05-03", newJobs: 247, duplicates: 190 },
  { date: "2026-05-04", newJobs: 385, duplicates: 420 },
  { date: "2026-05-05", newJobs: 481, duplicates: 390 },
  { date: "2026-05-06", newJobs: 498, duplicates: 520 },
  { date: "2026-05-07", newJobs: 388, duplicates: 300 },
  { date: "2026-05-08", newJobs: 149, duplicates: 210 },
  { date: "2026-05-09", newJobs: 227, duplicates: 180 },
  { date: "2026-05-10", newJobs: 293, duplicates: 330 },
  { date: "2026-05-11", newJobs: 335, duplicates: 270 },
  { date: "2026-05-12", newJobs: 197, duplicates: 240 },
  { date: "2026-05-13", newJobs: 197, duplicates: 160 },
  { date: "2026-05-14", newJobs: 448, duplicates: 490 },
  { date: "2026-05-15", newJobs: 473, duplicates: 380 },
  { date: "2026-05-16", newJobs: 338, duplicates: 400 },
  { date: "2026-05-17", newJobs: 499, duplicates: 420 },
  { date: "2026-05-18", newJobs: 315, duplicates: 350 },
  { date: "2026-05-19", newJobs: 235, duplicates: 180 },
  { date: "2026-05-20", newJobs: 177, duplicates: 230 },
  { date: "2026-05-21", newJobs: 82, duplicates: 140 },
  { date: "2026-05-22", newJobs: 81, duplicates: 120 },
  { date: "2026-05-23", newJobs: 252, duplicates: 290 },
  { date: "2026-05-24", newJobs: 294, duplicates: 220 },
  { date: "2026-05-25", newJobs: 201, duplicates: 250 },
  { date: "2026-05-26", newJobs: 213, duplicates: 170 },
  { date: "2026-05-27", newJobs: 420, duplicates: 460 },
  { date: "2026-05-28", newJobs: 233, duplicates: 190 },
  { date: "2026-05-29", newJobs: 78, duplicates: 130 },
  { date: "2026-05-30", newJobs: 340, duplicates: 280 },
  { date: "2026-05-31", newJobs: 178, duplicates: 230 },
  { date: "2026-06-01", newJobs: 178, duplicates: 200 },
  { date: "2026-06-02", newJobs: 470, duplicates: 410 },
  { date: "2026-06-03", newJobs: 103, duplicates: 160 },
  { date: "2026-06-04", newJobs: 439, duplicates: 380 },
  { date: "2026-06-05", newJobs: 88, duplicates: 140 },
  { date: "2026-06-06", newJobs: 294, duplicates: 250 },
  { date: "2026-06-07", newJobs: 323, duplicates: 370 },
  { date: "2026-06-08", newJobs: 385, duplicates: 320 },
  { date: "2026-06-09", newJobs: 438, duplicates: 480 },
  { date: "2026-06-10", newJobs: 155, duplicates: 200 },
  { date: "2026-06-11", newJobs: 92, duplicates: 150 },
  { date: "2026-06-12", newJobs: 492, duplicates: 420 },
  { date: "2026-06-13", newJobs: 81, duplicates: 130 },
  { date: "2026-06-14", newJobs: 426, duplicates: 380 },
  { date: "2026-06-15", newJobs: 307, duplicates: 350 },
  { date: "2026-06-16", newJobs: 371, duplicates: 310 },
  { date: "2026-06-17", newJobs: 475, duplicates: 520 },
  { date: "2026-06-18", newJobs: 107, duplicates: 170 },
  { date: "2026-06-19", newJobs: 341, duplicates: 290 },
  { date: "2026-06-20", newJobs: 408, duplicates: 450 },
  { date: "2026-06-21", newJobs: 169, duplicates: 210 },
  { date: "2026-06-22", newJobs: 317, duplicates: 270 },
  { date: "2026-06-23", newJobs: 480, duplicates: 530 },
  { date: "2026-06-24", newJobs: 132, duplicates: 180 },
  { date: "2026-06-25", newJobs: 141, duplicates: 190 },
  { date: "2026-06-26", newJobs: 434, duplicates: 380 },
  { date: "2026-06-27", newJobs: 448, duplicates: 490 },
  { date: "2026-06-28", newJobs: 149, duplicates: 200 },
  { date: "2026-06-29", newJobs: 103, duplicates: 160 },
  { date: "2026-06-30", newJobs: 446, duplicates: 400 },
]

const chartConfig = {
  jobs: {
    label: "Jobs",
  },
  newJobs: {
    label: "New jobs",
    color: "var(--primary)",
  },
  duplicates: {
    label: "Duplicates skipped",
    color: "var(--primary)",
  },
} satisfies ChartConfig

export function ChartAreaInteractive() {
  const isMobile = useIsMobile()
  const [timeRange, setTimeRange] = React.useState("90d")

  React.useEffect(() => {
    if (isMobile) {
      setTimeRange("7d")
    }
  }, [isMobile])

  const filteredData = chartData.filter((item) => {
    const date = new Date(item.date)
    const referenceDate = new Date("2026-06-30")
    let daysToSubtract = 90
    if (timeRange === "30d") {
      daysToSubtract = 30
    } else if (timeRange === "7d") {
      daysToSubtract = 7
    }
    const startDate = new Date(referenceDate)
    startDate.setDate(startDate.getDate() - daysToSubtract)
    return date >= startDate
  })

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>Jobs Scraped</CardTitle>
        <CardDescription>
          <span className="hidden @[540px]/card:block">
            Jobs scraped per day for the last 3 months
          </span>
          <span className="@[540px]/card:hidden">Last 3 months</span>
        </CardDescription>
        <CardAction>
          <ToggleGroup
            multiple={false}
            value={timeRange ? [timeRange] : []}
            onValueChange={(value) => {
              setTimeRange(value[0] ?? "90d")
            }}
            variant="outline"
            className="hidden *:data-[slot=toggle-group-item]:px-4! @[767px]/card:flex"
          >
            <ToggleGroupItem value="90d">Last 3 months</ToggleGroupItem>
            <ToggleGroupItem value="30d">Last 30 days</ToggleGroupItem>
            <ToggleGroupItem value="7d">Last 7 days</ToggleGroupItem>
          </ToggleGroup>
          <Select
            value={timeRange}
            onValueChange={(value) => {
              if (value !== null) {
                setTimeRange(value)
              }
            }}
          >
            <SelectTrigger
              className="flex w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden"
              size="sm"
              aria-label="Select a value"
            >
              <SelectValue placeholder="Last 3 months" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="90d" className="rounded-lg">
                Last 3 months
              </SelectItem>
              <SelectItem value="30d" className="rounded-lg">
                Last 30 days
              </SelectItem>
              <SelectItem value="7d" className="rounded-lg">
                Last 7 days
              </SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="fillNewJobs" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-newJobs)"
                  stopOpacity={1.0}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-newJobs)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillDuplicates" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-duplicates)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-duplicates)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })
                  }}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="duplicates"
              type="natural"
              fill="url(#fillDuplicates)"
              stroke="var(--color-duplicates)"
              stackId="a"
            />
            <Area
              dataKey="newJobs"
              type="natural"
              fill="url(#fillNewJobs)"
              stroke="var(--color-newJobs)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
