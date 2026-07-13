import { UserCrudTable } from "@/components/user-crud-table"

const fields = [
  { key: "title", label: "Title", section: "Basic Information" },
  { key: "company", label: "Company", section: "Basic Information" },
  { key: "location", label: "Location", section: "Basic Information" },
  {
    key: "type",
    label: "Type",
    options: ["Job", "Internship", "Training", "Workshop", "Volunteering", "Course", "Bootcamp", "Diploma"],
    section: "Classification",
  },
  {
    key: "categories",
    label: "Categories",
    options: [
      "IT & Software",
      "Engineering",
      "Healthcare",
      "Education",
      "Marketing",
      "Finance",
      "Design",
      "Media",
      "Hospitality",
      "Logistics",
    ],
    multiple: true,
    section: "Classification",
  },
  {
    key: "employment",
    label: "Employment Type",
    options: ["Full-time", "Part-time", "Contract", "Freelance", "Temporary"],
    section: "Classification",
  },
  { key: "description", label: "Description", type: "textarea" as const, hideFromTable: true, section: "Description" },
  { key: "status", label: "Status", options: ["Published", "Draft", "Closed"], section: "Status & Dates" },
  { key: "deadline", label: "Application Deadline", type: "date" as const, section: "Status & Dates" },
  { key: "createdAt", label: "Creation Date", autoDate: true, type: "date" as const },
]

const rows = [
  { id: 1, title: "Software Engineer", company: "Wazzifa Tech", location: "Beirut, Lebanon", type: "Job", categories: "IT & Software", employment: "Full-time", status: "Published", description: "Full-stack engineer position building scalable cloud applications. Experience with AWS and containerization required.", deadline: "2026-08-12", createdAt: "2026-07-09" },
  { id: 2, title: "Nursing Internship", company: "MedCare Hospital", location: "Tripoli, Lebanon", type: "Internship", categories: "Healthcare", employment: "Full-time", status: "Published", description: "Clinical nursing internship in a 200-bed hospital. Supervised practice in various departments with mentorship from experienced nurses.", deadline: "2026-08-05", createdAt: "2026-07-07" },
  { id: 3, title: "First Aid Training", company: "Red Cross Lebanon", location: "Saida, Lebanon", type: "Training", categories: "Healthcare, Education", employment: "Temporary", status: "Published", description: "Certified first aid and CPR training course. Learn life-saving techniques with hands-on practice scenarios.", deadline: "2026-07-28", createdAt: "2026-07-05" },
  { id: 4, title: "Photography Workshop", company: "Beirut Arts Center", location: "Jounieh, Lebanon", type: "Workshop", categories: "Media, Design", employment: "Part-time", status: "Draft", description: "Master photography techniques from composition to editing. Bring your own camera or use provided equipment.", deadline: "2026-07-22", createdAt: "2026-07-03" },
  { id: 7, title: "Digital Marketing Course", company: "Wazzifa Academy", location: "Remote", type: "Course", categories: "Marketing, Education", employment: "Part-time", status: "Published", description: "Learn SEO, SEM, social media marketing, and analytics. Self-paced online course with certification upon completion.", deadline: "2026-08-25", createdAt: "2026-07-01" },
  { id: 8, title: "Business Administration Diploma", company: "Beirut Business School", location: "Beirut, Lebanon", type: "Diploma", categories: "Finance, Education", employment: "Full-time", status: "Published", description: "2-year diploma program covering business management, accounting, and organizational leadership.", deadline: "2026-09-01", createdAt: "2026-06-25" },
  { id: 5, title: "Arabic Content Editor", company: "Wazzifa Media", location: "Remote", type: "Job", categories: "Media", employment: "Freelance", status: "Published", description: "Remote role editing and creating Arabic content for media publications. Native Arabic speaker with editing experience required.", deadline: "2026-08-08", createdAt: "2026-06-30" },
  { id: 6, title: "Food Bank Volunteers", company: "Lebanese Food Bank", location: "Beirut, Lebanon", type: "Volunteering", categories: "Logistics", employment: "Temporary", status: "Closed", description: "Help sort and distribute food to families in need. No experience necessary, we provide full training.", deadline: "2026-07-05", createdAt: "2026-06-22" },
]

export default function WazzifaOpportunitiesPage() {
  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <UserCrudTable
        title="Wazzifa Opportunities"
        description="Opportunities published through Wazzifa."
        entityLabel="Opportunity"
        fields={fields}
        initialRows={rows}
      />
    </div>
  )
}
