"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { TrendingDownIcon, TrendingUpIcon } from "lucide-react"

type TimeRange = "all" | "year" | "month"

const rangeLabels: Record<TimeRange, string> = {
  all: "All time",
  year: "This year",
  month: "This month",
}

const chartConfig = {
  jobs: {
    label: "Jobs",
    color: "var(--primary)",
  },
} satisfies ChartConfig

function RankedBarChart({
  title,
  description,
  dataByRange,
  categoryKey,
}: {
  title: string
  description: string
  dataByRange: Record<TimeRange, { name: string; jobs: number }[]>
  categoryKey: string
}) {
  const [timeRange, setTimeRange] = React.useState<TimeRange>("all")
  const data = dataByRange[timeRange]

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          {description} — {rangeLabels[timeRange].toLowerCase()}
        </CardDescription>
        <CardAction>
          <ToggleGroup
            multiple={false}
            value={[timeRange]}
            onValueChange={(value) => {
              if (value[0]) setTimeRange(value[0] as TimeRange)
            }}
            variant="outline"
            className="hidden *:data-[slot=toggle-group-item]:px-4! @[600px]/card:flex"
          >
            <ToggleGroupItem value="all">All Time</ToggleGroupItem>
            <ToggleGroupItem value="year">Yearly</ToggleGroupItem>
            <ToggleGroupItem value="month">Monthly</ToggleGroupItem>
          </ToggleGroup>
          <Select
            value={timeRange}
            onValueChange={(value) => {
              if (value !== null) setTimeRange(value as TimeRange)
            }}
            items={[
              { label: "All Time", value: "all" },
              { label: "Yearly", value: "year" },
              { label: "Monthly", value: "month" },
            ]}
          >
            <SelectTrigger
              className="flex w-32 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[600px]/card:hidden"
              size="sm"
              aria-label="Select a time range"
            >
              <SelectValue placeholder="All Time" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="all" className="rounded-lg">
                All Time
              </SelectItem>
              <SelectItem value="year" className="rounded-lg">
                Yearly
              </SelectItem>
              <SelectItem value="month" className="rounded-lg">
                Monthly
              </SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <ChartContainer
            config={chartConfig}
            className="aspect-auto h-80"
            style={{
              width: `${Math.max(data.length * 64, 600)}px`,
            }}
          >
            <BarChart data={data} margin={{ top: 12, bottom: 48 }}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey={categoryKey}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                interval={0}
                angle={-40}
                textAnchor="end"
                height={60}
              />
              <YAxis type="number" hide />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar
                dataKey="jobs"
                fill="var(--color-jobs)"
                radius={[4, 4, 0, 0]}
                barSize={32}
              />
            </BarChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  )
}

const jobsByPlatform: Record<TimeRange, { name: string; jobs: number }[]> = {
  all: [
    { name: "LinkedIn", jobs: 48200 },
    { name: "Indeed", jobs: 39400 },
    { name: "Glassdoor", jobs: 21700 },
    { name: "Bayt", jobs: 15600 },
    { name: "Monster", jobs: 13800 },
    { name: "Wuzzuf", jobs: 12100 },
    { name: "GulfTalent", jobs: 11400 },
    { name: "NaukriGulf", jobs: 10200 },
    { name: "ZipRecruiter", jobs: 9600 },
    { name: "Akhtaboot", jobs: 8700 },
    { name: "SimplyHired", jobs: 8100 },
    { name: "Forasna", jobs: 7300 },
    { name: "StepStone", jobs: 6800 },
    { name: "Hirelebanese", jobs: 6200 },
    { name: "CareerBuilder", jobs: 5700 },
    { name: "Dice", jobs: 5100 },
    { name: "Adzuna", jobs: 4600 },
    { name: "Jobstreet", jobs: 4000 },
    { name: "Jooble", jobs: 3400 },
    { name: "RemoteOK", jobs: 2900 },
  ],
  year: [
    { name: "LinkedIn", jobs: 30000 },
    { name: "Indeed", jobs: 24100 },
    { name: "Glassdoor", jobs: 14100 },
    { name: "Bayt", jobs: 11300 },
    { name: "Monster", jobs: 9600 },
    { name: "Wuzzuf", jobs: 8400 },
    { name: "GulfTalent", jobs: 7900 },
    { name: "NaukriGulf", jobs: 7100 },
    { name: "ZipRecruiter", jobs: 6600 },
    { name: "Akhtaboot", jobs: 6000 },
    { name: "SimplyHired", jobs: 5600 },
    { name: "Forasna", jobs: 5000 },
    { name: "StepStone", jobs: 4600 },
    { name: "Hirelebanese", jobs: 4200 },
    { name: "CareerBuilder", jobs: 3800 },
    { name: "Dice", jobs: 3400 },
    { name: "Adzuna", jobs: 3000 },
    { name: "Jobstreet", jobs: 2600 },
    { name: "Jooble", jobs: 2200 },
    { name: "RemoteOK", jobs: 1800 },
  ],
  month: [
    { name: "LinkedIn", jobs: 5900 },
    { name: "Indeed", jobs: 4700 },
    { name: "Glassdoor", jobs: 2800 },
    { name: "Bayt", jobs: 2300 },
    { name: "Monster", jobs: 1900 },
    { name: "Wuzzuf", jobs: 1700 },
    { name: "GulfTalent", jobs: 1550 },
    { name: "NaukriGulf", jobs: 1400 },
    { name: "ZipRecruiter", jobs: 1300 },
    { name: "Akhtaboot", jobs: 1180 },
    { name: "SimplyHired", jobs: 1080 },
    { name: "Forasna", jobs: 960 },
    { name: "StepStone", jobs: 880 },
    { name: "Hirelebanese", jobs: 810 },
    { name: "CareerBuilder", jobs: 730 },
    { name: "Dice", jobs: 650 },
    { name: "Adzuna", jobs: 560 },
    { name: "Jobstreet", jobs: 480 },
    { name: "Jooble", jobs: 400 },
    { name: "RemoteOK", jobs: 330 },
  ],
}

export function JobsPerPlatformChart() {
  return (
    <RankedBarChart
      title="Jobs per Platform"
      description="Jobs scraped from each external platform"
      dataByRange={jobsByPlatform}
      categoryKey="name"
    />
  )
}

const opportunitiesByPoster: Record<TimeRange, { name: string; jobs: number }[]> = {
  all: [
    { name: "Company", jobs: 3400 },
    { name: "HR", jobs: 2100 },
    { name: "Employers", jobs: 980 },
  ],
  year: [
    { name: "Company", jobs: 2200 },
    { name: "HR", jobs: 1400 },
    { name: "Employers", jobs: 640 },
  ],
  month: [
    { name: "Company", jobs: 410 },
    { name: "HR", jobs: 260 },
    { name: "Employers", jobs: 120 },
  ],
}

export function EmployerOpportunitiesChart() {
  return (
    <RankedBarChart
      title="Opportunities by Poster"
      description="Employer opportunities grouped by who posted them"
      dataByRange={opportunitiesByPoster}
      categoryKey="name"
    />
  )
}

function StatCard({
  description,
  value,
  trend,
  trendUp,
  footerTitle,
  footerSubtitle,
}: {
  description: string
  value: string
  trend: string
  trendUp: boolean
  footerTitle: string
  footerSubtitle: string
}) {
  const TrendIcon = trendUp ? TrendingUpIcon : TrendingDownIcon
  return (
    <Card className="@container/card">
      <CardHeader>
        <CardDescription>{description}</CardDescription>
        <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
          {value}
        </CardTitle>
        <CardAction>
          <Badge variant="outline">
            <TrendIcon />
            {trend}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter className="flex-col items-start gap-1.5 text-sm">
        <div className="line-clamp-1 flex gap-2 font-medium">
          {footerTitle} <TrendIcon className="size-4" />
        </div>
        <div className="text-muted-foreground">{footerSubtitle}</div>
      </CardFooter>
    </Card>
  )
}

export function ScrapedStatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
      <StatCard
        description="Total Jobs Scraped"
        value="128,450"
        trend="+12.5%"
        trendUp
        footerTitle="Trending up this month"
        footerSubtitle="Across all connected sources"
      />
      <StatCard
        description="Active Sources"
        value="20"
        trend="+2"
        trendUp
        footerTitle="2 new sources added"
        footerSubtitle="Scrapers running on schedule"
      />
      <StatCard
        description="Scrape Success Rate"
        value="96.4%"
        trend="-1.2%"
        trendUp={false}
        footerTitle="Slight dip this week"
        footerSubtitle="Failed runs need attention"
      />
      <StatCard
        description="New Jobs (24h)"
        value="1,284"
        trend="+8.2%"
        trendUp
        footerTitle="Steady inflow of listings"
        footerSubtitle="After deduplication across sources"
      />
    </div>
  )
}

export function EmployerStatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
      <StatCard
        description="Total Employer Opportunities"
        value="6,480"
        trend="+9.1%"
        trendUp
        footerTitle="Trending up this month"
        footerSubtitle="Posted by companies, HR, and the platform team"
      />
      <StatCard
        description="Published"
        value="5,120"
        trend="+7.4%"
        trendUp
        footerTitle="Most opportunities are live"
        footerSubtitle="Visible to job seekers"
      />
      <StatCard
        description="Draft"
        value="890"
        trend="+3.0%"
        trendUp
        footerTitle="Awaiting review"
        footerSubtitle="Not yet published"
      />
      <StatCard
        description="Closed"
        value="470"
        trend="-2.1%"
        trendUp={false}
        footerTitle="Fewer closures this month"
        footerSubtitle="Deadline passed or filled"
      />
    </div>
  )
}
