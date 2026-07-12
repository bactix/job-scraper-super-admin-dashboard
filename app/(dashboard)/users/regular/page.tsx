import { UserCrudTable } from "@/components/user-crud-table"

const fields = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email", type: "email" as const },
  { key: "status", label: "Status", options: ["Active", "Pending", "Disabled"] },
]

const rows = [
  { id: 1, name: "Ali Hassan", email: "ali.hassan@example.com", status: "Active" },
  { id: 2, name: "Maya Khoury", email: "maya.khoury@example.com", status: "Active" },
  { id: 3, name: "John Smith", email: "john.smith@example.com", status: "Pending" },
  { id: 4, name: "Fatima Zein", email: "fatima.zein@example.com", status: "Disabled" },
  { id: 5, name: "Carlos Rivera", email: "carlos.rivera@example.com", status: "Active" },
  { id: 6, name: "Nour Saad", email: "nour.saad@example.com", status: "Pending" },
  { id: 7, name: "Emma Wilson", email: "emma.wilson@example.com", status: "Disabled" },
  { id: 8, name: "Khaled Mansour", email: "khaled.mansour@example.com", status: "Active" },
]

export default function RegularUsersPage() {
  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <UserCrudTable
        title="Regular Users"
        description="Manage job seekers registered on the platform."
        entityLabel="User"
        fields={fields}
        initialRows={rows}
      />
    </div>
  )
}
