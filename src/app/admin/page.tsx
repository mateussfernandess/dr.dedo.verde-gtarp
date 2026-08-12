import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import CreateUserForm from "./CreateUserForm"
import UserList from "./UserList"
import { getUsers } from "./actions/users"
export default async function AdminDashboard() {
    const session = await getServerSession(authOptions)
    if (session?.user?.role !== "ADMIN") redirect("/dashboard")
    const users = await getUsers()
    return <div className="p-8 max-w-7xl mx-auto"><h1 className="text-3xl font-bold mb-8">Admin</h1><CreateUserForm /><UserList users={users} currentUserId={session.user.id} /></div>
}
