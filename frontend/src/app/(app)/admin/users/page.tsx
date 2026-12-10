import SideBar from "@/components/layout/Sidebar";
import AdminUsersTable, { AdminUserRow } from "@/components/admin/users/AdminUsersTable";

const USERS: AdminUserRow[] = [
    { id: 1, name: "Sara El Fassi",   email: "sara@example.com",    role: "attendee",  joined_at: "2025-01-12" },
    { id: 2, name: "Amine Mrani",     email: "amine@example.com",   role: "organizer", joined_at: "2024-11-03" },
    { id: 3, name: "Karim Benhaddou", email: "karim@example.com",   role: "attendee",  joined_at: "2025-02-20" },
    { id: 4, name: "Leila Amrani",    email: "leila@example.com",   role: "organizer", joined_at: "2024-09-15" },
    { id: 5, name: "Nadia Oufkir",    email: "nadia@example.com",   role: "attendee",  joined_at: "2025-03-08" },
    { id: 6, name: "Youssef Tahiri",  email: "youssef@example.com", role: "admin",     joined_at: "2024-06-01" },
    { id: 7, name: "Fatima Zahra",    email: "fatima@example.com",  role: "attendee",  joined_at: "2025-04-17" },
    { id: 8, name: "Omar Benali",     email: "omar@example.com",    role: "organizer", joined_at: "2025-05-02" },
]

export default function AdminUsers()
{
    return (
        <SideBar>
            <div className="flex items-center justify-between">
                <h3>Users</h3>
            </div>
            <AdminUsersTable users={USERS}/>
        </SideBar>
    )
}
