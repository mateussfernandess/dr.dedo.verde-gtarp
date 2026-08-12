"use server"
import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
export async function getBrands() {
    const session = await getServerSession(authOptions)
    if (!session?.user) throw new Error("Unauthorized")
    return prisma.brand.findMany({ where: { userId: session.user.id }, include: { _count: { select: { strains: true } } } })
}
export async function createBrand(data: FormData) {
    const session = await getServerSession(authOptions)
    if (!session?.user) throw new Error("Unauthorized")
    const name = data.get("name") as string; if (!name) throw new Error("Name is required")
    const count = await prisma.brand.count({ where: { userId: session.user.id } })
    if (count >= 5) return { error: "Limite" }
    try { await prisma.brand.create({ data: { name, userId: session.user.id } }); revalidatePath("/dashboard"); return { success: true } } catch { return { error: "Failed" } }
}
