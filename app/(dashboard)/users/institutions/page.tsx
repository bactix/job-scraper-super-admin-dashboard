import { UserCrudTable } from "@/components/user-crud-table"

const fields = [
  { key: "name", label: "Institution" },
  { key: "contact", label: "Contact Person" },
  { key: "email", label: "Email", type: "email" as const },
  {
    key: "type",
    label: "Type",
    options: ["HR", "Company"],
  },
  { key: "status", label: "Status", options: ["Active", "Pending", "Disabled"] },
]

const rows = [
  { id: 1, name: "TechCorp LB", contact: "Rana Aoun", email: "hr@techcorp.com", type: "Company", status: "Active" },
  { id: 2, name: "TalentBridge HR", contact: "Lara Nassar", email: "info@talentbridge.com", type: "HR", status: "Active" },
  { id: 3, name: "Global Hire Inc.", contact: "Sam Peterson", email: "contact@globalhire.com", type: "HR", status: "Pending" },
  { id: 4, name: "Beirut Digital District", contact: "Hala Chami", email: "jobs@bdd.co", type: "Company", status: "Active" },
  { id: 5, name: "Cedar Software", contact: "Omar Fakih", email: "careers@cedarsoft.com", type: "Company", status: "Active" },
  { id: 6, name: "PeopleFirst HR", contact: "Dina Hamdan", email: "team@peoplefirst.com", type: "HR", status: "Disabled" },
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
      />
    </div>
  )
}
