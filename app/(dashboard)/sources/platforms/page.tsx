import { UserCrudTable } from "@/components/user-crud-table"

const fields = [
  { key: "name", label: "Platform" },
  { key: "url", label: "URL" },
  {
    key: "category",
    label: "Category",
    options: [
      "Job Board",
      "Aggregator",
      "Remote Jobs",
      "Freelance",
      "Staffing Agency",
    ],
  },
  { key: "status", label: "Status", options: ["Active", "Paused", "Error"] },
]

const rows = [
  { id: 1, name: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs", category: "Job Board", status: "Active" },
  { id: 2, name: "Indeed", url: "https://www.indeed.com", category: "Aggregator", status: "Active" },
  { id: 3, name: "Glassdoor", url: "https://www.glassdoor.com/Job", category: "Job Board", status: "Active" },
  { id: 4, name: "Bayt", url: "https://www.bayt.com", category: "Job Board", status: "Active" },
  { id: 5, name: "RemoteOK", url: "https://remoteok.com", category: "Remote Jobs", status: "Active" },
  { id: 6, name: "Monster", url: "https://www.monster.com", category: "Job Board", status: "Paused" },
  { id: 7, name: "ZipRecruiter", url: "https://www.ziprecruiter.com", category: "Aggregator", status: "Paused" },
  { id: 8, name: "Wellfound", url: "https://wellfound.com/jobs", category: "Job Board", status: "Error" },
]

export default function PlatformsPage() {
  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <UserCrudTable
        title="Platforms"
        description="Manage the external platforms that jobs are scraped from."
        entityLabel="Platform"
        fields={fields}
        initialRows={rows}
      />
    </div>
  )
}
