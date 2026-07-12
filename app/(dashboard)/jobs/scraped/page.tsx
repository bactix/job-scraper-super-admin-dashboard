import { UserCrudTable } from "@/components/user-crud-table"

const fields = [
  { key: "title", label: "Job Title" },
  { key: "company", label: "Company" },
  { key: "source", label: "Source" },
  { key: "location", label: "Location" },
  { key: "scrapedAt", label: "Scraped At" },
]

const rows = [
  { id: 1, title: "Senior Frontend Developer", company: "Areeba", source: "LinkedIn Jobs", location: "Beirut, Lebanon", scrapedAt: "2026-07-10" },
  { id: 2, title: "DevOps Engineer", company: "Murex", source: "LinkedIn Jobs", location: "Beirut, Lebanon", scrapedAt: "2026-07-10" },
  { id: 3, title: "Data Analyst", company: "Zain Group", source: "Bayt", location: "Kuwait City, Kuwait", scrapedAt: "2026-07-10" },
  { id: 4, title: "Full Stack Developer", company: "Toters", source: "Indeed", location: "Remote", scrapedAt: "2026-07-09" },
  { id: 5, title: "Product Manager", company: "Anghami", source: "Glassdoor", location: "Abu Dhabi, UAE", scrapedAt: "2026-07-09" },
  { id: 6, title: "QA Engineer", company: "BML Istisharat", source: "Indeed", location: "Beirut, Lebanon", scrapedAt: "2026-07-09" },
  { id: 7, title: "Backend Engineer (Node.js)", company: "Cme Offshore", source: "RemoteOK", location: "Remote", scrapedAt: "2026-07-08" },
  { id: 8, title: "Marketing Specialist", company: "Aramex", source: "Bayt", location: "Dubai, UAE", scrapedAt: "2026-07-08" },
  { id: 9, title: "UI/UX Designer", company: "Monty Mobile", source: "LinkedIn Jobs", location: "Beirut, Lebanon", scrapedAt: "2026-07-08" },
  { id: 10, title: "Accountant", company: "Spinneys", source: "Monster", location: "Beirut, Lebanon", scrapedAt: "2026-07-07" },
]

export default function ScrapedJobsPage() {
  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <UserCrudTable
        title="Scraped Jobs"
        description="Jobs collected automatically from external websites."
        entityLabel="Job"
        fields={fields}
        initialRows={rows}
        readOnly
      />
    </div>
  )
}
