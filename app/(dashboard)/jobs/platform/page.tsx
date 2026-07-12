import { UserCrudTable } from "@/components/user-crud-table"

const fields = [
  { key: "title", label: "Job Title" },
  { key: "company", label: "Company" },
  {
    key: "postedBy",
    label: "Posted By",
    options: ["Company", "HR", "Platform"],
  },
  {
    key: "type",
    label: "Job Type",
    options: ["Full-time", "Part-time", "Contract", "Remote"],
  },
  { key: "status", label: "Status", options: ["Published", "Draft", "Closed"] },
]

const rows = [
  { id: 1, title: "React Developer", company: "TechCorp LB", postedBy: "Company", type: "Full-time", status: "Published" },
  { id: 2, title: "Sales Executive", company: "Beirut Digital District", postedBy: "HR", type: "Full-time", status: "Published" },
  { id: 3, title: "Graphic Designer", company: "Cedar Software", postedBy: "Company", type: "Contract", status: "Draft" },
  { id: 4, title: "Customer Support Agent", company: "TalentBridge HR", postedBy: "HR", type: "Part-time", status: "Published" },
  { id: 5, title: "Content Writer", company: "Job Scraper Platform", postedBy: "Platform", type: "Remote", status: "Published" },
  { id: 6, title: "Mobile Developer (Flutter)", company: "TechCorp LB", postedBy: "Company", type: "Full-time", status: "Closed" },
  { id: 7, title: "HR Coordinator", company: "PeopleFirst HR", postedBy: "HR", type: "Full-time", status: "Draft" },
]

export default function PlatformJobsPage() {
  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <UserCrudTable
        title="Platform Jobs"
        description="Jobs posted directly on the platform by companies, HR accounts, or the platform team."
        entityLabel="Job"
        fields={fields}
        initialRows={rows}
      />
    </div>
  )
}
