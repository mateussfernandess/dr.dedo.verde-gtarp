import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import prisma from "@/lib/prisma"
import Link from "next/link"
import { ArrowLeft, Network } from "lucide-react"
import PedigreeViewer from "./PedigreeViewer"

export default async function PedigreeDashboard({ params }: { params: { id: string } }) {
    const session = await getServerSession(authOptions)
    if (!session?.user) redirect("/login")
    const brand = await prisma.brand.findUnique({ where: { id: params.id, userId: session.user.id } })
    if (!brand) redirect("/dashboard")
    const strains = await prisma.strain.findMany({ where: { brandId: brand.id } })
    const strainData = strains.map(s => ({
        id: s.id, name: s.name, fatherId: s.fatherId, motherId: s.motherId,
        potency: s.potency, yield: s.yield, value: s.value
    }))
    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link href={`/dashboard/brand/${brand.id}`} className="text-sm text-gray-500 mb-4 inline-block">&larr; Voltar para {brand.name}</Link>
                <div className="flex items-center gap-3 mb-8 pb-4 border-b">
                    <Network className="h-8 w-8 text-purple-600" /><h1 className="text-3xl font-bold">Pedigree (Árvore Genealógica)</h1>
                </div>
                <PedigreeViewer strains={strainData} />
            </div>
        </div>
    )
}
