"use server"
import prisma from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { revalidatePath } from "next/cache"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
export async function getUsers() {
    const session = await getServerSession(authOptions)
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized")
    return prisma.user.findMany({ orderBy: { createdAt: 'desc' }, select: { id: true, name: true, email: true, role: true, createdAt: true } })
}
export async function createUser(data: FormData) {
    const session = await getServerSession(authOptions)
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized")
    const email = data.get("email") as string; const name = data.get("name") as string; const password = data.get("password") as string;
    if (!email || !password) throw new Error("Missing")
    const hashedPassword = await bcrypt.hash(password, 10)
    try { await prisma.user.create({ data: { email, name, password: hashedPassword, role: "USER" } }); revalidatePath("/admin"); return { success: true } }
    catch { return { error: "Failed" } }
}
export async function deleteUser(id: string) {
    const session = await getServerSession(authOptions)
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized")
    if (session?.user?.id === id) throw new Error("Cannot delete yourself")
    try { await prisma.user.delete({ where: { id } }); revalidatePath("/admin"); return { success: true } } catch { return { error: "Failed" } }
}
