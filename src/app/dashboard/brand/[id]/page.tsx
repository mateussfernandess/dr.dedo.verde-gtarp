import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import prisma from "@/lib/prisma"
import { getBrandStrains } from "./actions/strains"
import CreateStrainForm from "./CreateStrainForm"
import StrainList from "./StrainList"
import Link from "next/link"
export default async function BrandDashboard({ params }: { params: { id: string } }) {
    const session = await getServerSession(authOptions); if (!session?.user) redirect("/login");
    const brand = await prisma.brand.findUnique({ where: { id: params.id, userId: session.user.id } }); if (!brand) redirect("/dashboard");
    const strains = await getBrandStrains(brand.id);
    return <div className="p-8 max-w-7xl mx-auto">
        <Link href="/dashboard" className="text-gray-500 text-sm mb-4 inline-block">&larr; Voltar</Link>
        <div className="flex justify-between items-center mb-8"><h1 className="text-3xl font-bold">{brand.name}</h1>
        <div className="flex gap-2"><Link href={`/dashboard/brand/${brand.id}/tools`} className="bg-blue-50 text-blue-600 px-3 py-1 rounded">Ferramentas</Link><Link href={`/dashboard/brand/${brand.id}/pedigree`} className="bg-purple-50 text-purple-600 px-3 py-1 rounded">Pedigree</Link></div></div>
        <CreateStrainForm brandId={brand.id} existingStrains={strains} /><StrainList strains={strains} />
    </div>
}
