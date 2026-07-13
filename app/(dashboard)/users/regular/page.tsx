import { UserCrudTable } from "@/components/user-crud-table"

const fields = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email", type: "email" as const },
  { key: "phone", label: "Phone" },
  { key: "status", label: "Status", options: ["Active", "Pending", "Disabled"] },
]

const rows = [
  { id: 1, name: "Ali Hassan", email: "ali.hassan@example.com", phone: "+961 3 123 456", status: "Active" },
  { id: 2, name: "Maya Khoury", email: "maya.khoury@example.com", phone: "+961 70 234 567", status: "Active" },
  { id: 3, name: "John Smith", email: "john.smith@example.com", phone: "+1 555 013 4567", status: "Pending" },
  { id: 4, name: "Fatima Zein", email: "fatima.zein@example.com", phone: "+961 71 345 678", status: "Disabled" },
  { id: 5, name: "Carlos Rivera", email: "carlos.rivera@example.com", phone: "+34 612 345 678", status: "Active" },
  { id: 6, name: "Nour Saad", email: "nour.saad@example.com", phone: "+961 76 456 789", status: "Pending" },
  { id: 7, name: "Emma Wilson", email: "emma.wilson@example.com", phone: "+44 7700 900 123", status: "Disabled" },
  { id: 8, name: "Khaled Mansour", email: "khaled.mansour@example.com", phone: "+961 81 567 890", status: "Active" },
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
        resetPassword
      />
    </div>
  )
}
