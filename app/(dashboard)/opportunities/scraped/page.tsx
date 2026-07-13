import { UserCrudTable } from "@/components/user-crud-table"

const fields = [
  { key: "title", label: "Title", section: "Basic Information" },
  { key: "company", label: "Company", section: "Basic Information" },
  { key: "source", label: "Source", section: "Basic Information" },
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
  { key: "deadline", label: "Application Deadline", type: "date" as const, section: "Dates" },
  { key: "createdAt", label: "Creation Date", type: "date" as const, section: "Dates" },
  { key: "scrapedAt", label: "Scraped At", type: "date" as const, section: "Dates" },
]

const rows = [
  { id: 1, title: "Senior Frontend Developer", company: "Areeba", type: "Job", categories: "IT & Software", employment: "Full-time", source: "LinkedIn Jobs", location: "Beirut, Lebanon", description: "Lead frontend development with React and TypeScript. Mentor junior developers and drive UI/UX improvements.", deadline: "2026-08-10", createdAt: "2026-07-06", scrapedAt: "2026-07-10" },
  { id: 2, title: "DevOps Engineer", company: "Murex", type: "Job", categories: "IT & Software", employment: "Full-time", source: "LinkedIn Jobs", location: "Beirut, Lebanon", description: "Manage and optimize cloud infrastructure on AWS. Strong experience with Kubernetes, Docker, and CI/CD pipelines required.", deadline: "2026-08-02", createdAt: "2026-07-05", scrapedAt: "2026-07-10" },
  { id: 3, title: "Data Analyst", company: "Zain Group", type: "Job", categories: "IT & Software, Finance", employment: "Full-time", source: "Bayt", location: "Kuwait City, Kuwait", description: "Analyze business data to drive strategic decisions. SQL, Python, and Tableau expertise essential.", deadline: "2026-07-28", createdAt: "2026-07-04", scrapedAt: "2026-07-10" },
  { id: 4, title: "Software Engineering Internship", company: "Toters", type: "Internship", categories: "IT & Software", employment: "Full-time", source: "Indeed", location: "Remote", description: "6-month internship program for recent graduates. Rotate through different teams and learn industry best practices.", deadline: "2026-08-15", createdAt: "2026-07-03", scrapedAt: "2026-07-09" },
  { id: 5, title: "Product Manager", company: "Anghami", type: "Job", categories: "IT & Software, Media", employment: "Full-time", source: "Glassdoor", location: "Abu Dhabi, UAE", description: "Define product strategy and roadmap for our SaaS platform. Work closely with engineering, design, and marketing teams.", deadline: "2026-08-20", createdAt: "2026-07-02", scrapedAt: "2026-07-09" },
  { id: 6, title: "QA Engineer", company: "BML Istisharat", type: "Job", categories: "IT & Software", employment: "Contract", source: "Indeed", location: "Beirut, Lebanon", description: "Test and ensure quality of our software products. Write automated tests and identify bugs before release.", deadline: "2026-07-25", createdAt: "2026-07-01", scrapedAt: "2026-07-09" },
  { id: 7, title: "Backend Engineer (Node.js)", company: "Cme Offshore", type: "Job", categories: "IT & Software", employment: "Freelance", source: "RemoteOK", location: "Remote", description: "Develop and maintain APIs using Node.js and Express. Work with microservices architecture and PostgreSQL databases.", deadline: "2026-08-05", createdAt: "2026-06-30", scrapedAt: "2026-07-08" },
  { id: 8, title: "Digital Marketing Training", company: "Aramex", type: "Training", categories: "Marketing, Education", employment: "Part-time", source: "Bayt", location: "Dubai, UAE", description: "Comprehensive course on digital marketing fundamentals. Learn Google Analytics, SEO, and paid advertising strategies.", deadline: "2026-07-30", createdAt: "2026-06-29", scrapedAt: "2026-07-08" },
  { id: 9, title: "UI/UX Designer", company: "Monty Mobile", type: "Job", categories: "Design", employment: "Full-time", source: "LinkedIn Jobs", location: "Beirut, Lebanon", description: "Design user interfaces for web and mobile applications. Proficiency in Figma or similar design tools required.", deadline: "2026-08-01", createdAt: "2026-06-28", scrapedAt: "2026-07-08" },
  { id: 10, title: "Accountant", company: "Spinneys", type: "Job", categories: "Finance", employment: "Full-time", source: "Monster", location: "Beirut, Lebanon", description: "Manage financial records and prepare reports. CPA preferred, strong Excel skills essential.", deadline: "2026-07-22", createdAt: "2026-06-27", scrapedAt: "2026-07-07" },
]

export default function ScrapedOpportunitiesPage() {
  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <UserCrudTable
        title="Scraped Opportunities"
        description="Opportunities collected automatically from external websites."
        entityLabel="Opportunity"
        fields={fields}
        initialRows={rows}
      />
    </div>
  )
}
