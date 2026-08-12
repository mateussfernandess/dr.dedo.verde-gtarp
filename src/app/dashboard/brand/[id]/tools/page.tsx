import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import prisma from "@/lib/prisma"
import Link from "next/link"
import { ArrowLeft, Dna, Calculator } from "lucide-react"
import Simulator from "./Simulator"
import Recommender from "./Recommender"

export default async function ToolsDashboard({ params }: { params: { id: string } }) {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
        redirect("/login")
    }

    const brand = await prisma.brand.findUnique({
        where: { id: params.id, userId: session.user.id }
    })

    if (!brand) {
        redirect("/dashboard")
    }

    const strains = await prisma.strain.findMany({
        where: { brandId: brand.id },
        orderBy: { name: 'asc' }
    })

    const strainData = strains.map(s => ({
        id: s.id,
        name: s.name,
        yield: s.yield,
        speed: s.speed,
        seeds: s.seeds,
        value: s.value,
        potency: s.potency,
        waterEconomy: s.waterEconomy,
        fertEconomy: s.fertEconomy,
        nutriEconomy: s.nutriEconomy,
    }))

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-4">
                    <Link href={`/dashboard/brand/${brand.id}`} className="text-sm font-medium text-gray-500 hover:text-gray-700 flex items-center">
                        <ArrowLeft className="h-4 w-4 mr-1" /> Voltar para Genéticas ({brand.name})
                    </Link>
                </div>

                <div className="flex items-center gap-3 mb-8 pb-4 border-b">
                    <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                        <Calculator className="h-8 w-8 text-blue-600" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Ferramentas Genéticas</h1>
                        <p className="text-sm text-gray-500">Calculadora de Cruzamentos & Recomendador</p>
                    </div>
                </div>

                <div className="space-y-8">
                    <Simulator strains={strainData} />
                    <Recommender strains={strainData} />
                </div>
            </div>
        </div>
    )
}
