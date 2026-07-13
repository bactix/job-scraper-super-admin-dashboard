import { UserCrudTable } from "@/components/user-crud-table"

const fields = [
  { key: "title", label: "Title", section: "Basic Information" },
  { key: "company", label: "Company", section: "Basic Information" },
  {
    key: "postedBy",
    label: "Posted By",
    options: ["Company", "HR", "Employers"],
    section: "Basic Information",
  },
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
  { id: 1, title: "React Developer", company: "TechCorp LB", postedBy: "Company", type: "Job", categories: "IT & Software", employment: "Full-time", status: "Published", description: "Seeking experienced React developer to build responsive web applications. Must have 3+ years experience with React, Redux, and modern CSS.", deadline: "2026-08-15", createdAt: "2026-07-08" },
  { id: 2, title: "Marketing Internship", company: "Beirut Digital District", postedBy: "HR", type: "Internship", categories: "Marketing", employment: "Full-time", status: "Published", description: "3-month marketing internship focused on social media strategy and content creation. Great opportunity to learn digital marketing fundamentals.", deadline: "2026-08-01", createdAt: "2026-07-07" },
  { id: 3, title: "UI/UX Design Workshop", company: "Cedar Software", postedBy: "Company", type: "Workshop", categories: "Design, Media", employment: "Part-time", status: "Draft", description: "Hands-on workshop covering design principles, user research, and prototyping tools. Ideal for designers looking to enhance their skills.", deadline: "2026-07-25", createdAt: "2026-07-05" },
  { id: 4, title: "Customer Support Agent", company: "TalentBridge HR", postedBy: "HR", type: "Job", categories: "IT & Software", employment: "Part-time", status: "Published", description: "Remote customer support role providing technical assistance to clients. Training provided, flexible hours available.", deadline: "2026-07-30", createdAt: "2026-07-02" },
  { id: 5, title: "Web Development Bootcamp", company: "Job Scraper Platform", postedBy: "Employers", type: "Bootcamp", categories: "IT & Software, Education", employment: "Full-time", status: "Published", description: "Intensive 12-week bootcamp covering full-stack web development with JavaScript, React, Node.js, and PostgreSQL.", deadline: "2026-08-20", createdAt: "2026-06-28" },
  { id: 6, title: "Beach Cleanup Volunteers", company: "Green Lebanon NGO", postedBy: "Employers", type: "Volunteering", categories: "Logistics", employment: "Temporary", status: "Closed", description: "Join our team for a community beach cleanup event. Help protect our marine ecosystem and meet like-minded volunteers.", deadline: "2026-07-01", createdAt: "2026-06-20" },
  { id: 7, title: "HR Coordinator", company: "PeopleFirst HR", postedBy: "HR", type: "Job", categories: "Finance", employment: "Full-time", status: "Draft", description: "Coordinate HR operations including recruitment, onboarding, and employee relations. Reporting to HR Manager.", deadline: "2026-08-10", createdAt: "2026-06-15" },
]

export default function EmployerOpportunitiesPage() {
  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <UserCrudTable
        title="Employer Opportunities"
        description="Opportunities posted directly by companies, HR accounts, or employer partners."
        entityLabel="Opportunity"
        fields={fields}
        initialRows={rows}
      />
    </div>
  )
}
