import { JobsPerPlatformChart, ScrapedStatCards } from "@/components/analytics-charts"

export default function ScrapedAnalyticsPage() {
  return (
    <div className="@container/main flex flex-col gap-4 px-4 py-4 md:gap-6 md:py-6 lg:px-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold">Scraped Analytics</h2>
        <p className="text-sm text-muted-foreground">
          Stats on opportunities collected automatically from external platforms.
        </p>
      </div>
      <ScrapedStatCards />
      <JobsPerPlatformChart />
    </div>
  )
}
