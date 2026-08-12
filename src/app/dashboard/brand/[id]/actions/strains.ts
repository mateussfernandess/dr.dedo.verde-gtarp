"use server"
import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
export async function getBrandStrains(brandId: string) {
    const session = await getServerSession(authOptions); if (!session?.user) throw new Error("Unauthorized");
    return prisma.strain.findMany({ where: { brandId }, orderBy: { createdAt: 'desc' }, include: { father: {select: {name: true}}, mother: {select: {name: true}} } })
}
export async function createStrain(brandId: string, data: any) {
    try {
        await prisma.strain.create({
            data: { brandId, name: data.name, yield: parseInt(data.yield), speed: parseInt(data.speed), seeds: parseInt(data.seeds), value: parseInt(data.value), potency: parseInt(data.potency), waterEconomy: parseInt(data.waterEconomy), fertEconomy: parseInt(data.fertEconomy), nutriEconomy: parseInt(data.nutriEconomy), flowerQuantity: parseInt(data.flowerQuantity)||0, seedQuantity: parseInt(data.seedQuantity)||0, fatherId: data.fatherId||null, motherId: data.motherId||null }
        })
        revalidatePath(`/dashboard/brand/${brandId}`); return { success: true }
    } catch { return { error: "Failed" } }
}
