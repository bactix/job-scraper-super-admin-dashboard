import { UserCrudTable } from "@/components/user-crud-table"

const fields = [
  { key: "name", label: "Institution" },
  { key: "contact", label: "Contact Person" },
  { key: "email", label: "Email", type: "email" as const },
  { key: "phone", label: "Phone" },
  {
    key: "type",
    label: "Type",
    options: [
      "Company",
      "HR",
      "University / School",
      "Training Center / Academy",
      "NGO / Non-profit",
      "Government / Public Institution",
      "Hospital / Healthcare Institution",
      "Recruitment Agency",
    ],
  },
  { key: "status", label: "Status", options: ["Active", "Pending", "Disabled"] },
]

const rows = [
  { id: 1, name: "TechCorp LB", contact: "Rana Aoun", email: "hr@techcorp.com", phone: "+961 1 234 567", type: "Company", status: "Active" },
  { id: 2, name: "TalentBridge HR", contact: "Lara Nassar", email: "info@talentbridge.com", phone: "+961 1 345 678", type: "HR", status: "Active" },
  { id: 3, name: "Global Hire Inc.", contact: "Sam Peterson", email: "contact@globalhire.com", phone: "+1 555 019 8765", type: "HR", status: "Pending" },
  { id: 4, name: "Beirut Digital District", contact: "Hala Chami", email: "jobs@bdd.co", phone: "+961 1 456 789", type: "Company", status: "Active" },
  { id: 5, name: "Cedar Software", contact: "Omar Fakih", email: "careers@cedarsoft.com", phone: "+961 4 567 890", type: "Company", status: "Active" },
  { id: 6, name: "PeopleFirst HR", contact: "Dina Hamdan", email: "team@peoplefirst.com", phone: "+961 5 678 901", type: "HR", status: "Disabled" },
  { id: 7, name: "Hope for Lebanon", contact: "Karim Abou Jaoude", email: "info@hopeforlebanon.org", phone: "+961 1 789 012", type: "NGO / Non-profit", status: "Active" },
  { id: 8, name: "American University of Beirut", contact: "Ziad Karam", email: "careers@aub.edu.lb", phone: "+961 1 350 000", type: "University / School", status: "Active" },
  { id: 9, name: "SE Factory", contact: "Rami Bahsoun", email: "hello@sefactory.io", phone: "+961 3 890 123", type: "Training Center / Academy", status: "Active" },
  { id: 10, name: "Ministry of Labor", contact: "Layal Hachem", email: "jobs@labor.gov.lb", phone: "+961 1 540 114", type: "Government / Public Institution", status: "Pending" },
  { id: 11, name: "AUBMC", contact: "Nadia Sfeir", email: "hr@aubmc.org.lb", phone: "+961 1 374 374", type: "Hospital / Healthcare Institution", status: "Active" },
  { id: 12, name: "LevelUp Recruiters", contact: "Joe Matta", email: "team@leveluprec.com", phone: "+961 76 234 890", type: "Recruitment Agency", status: "Active" },
]

export default function InstitutionUsersPage() {
  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <UserCrudTable
        title="Institution Users"
        description="Manage HR and company accounts on the platform."
        entityLabel="Institution"
        fields={fields}
        initialRows={rows}
        resetPassword
      />
    </div>
  )
}
