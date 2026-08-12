import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { getBrands } from "./actions/brands"
import CreateBrandForm from "./CreateBrandForm"
import BrandList from "./BrandList"
export default async function Dashboard() {
    const session = await getServerSession(authOptions); if (!session?.user) redirect("/login");
    const brands = await getBrands();
    return <div className="p-8 max-w-7xl mx-auto">
        <div className="flex justify-between mb-8"><h1 className="text-3xl font-bold">Minhas Marcas</h1>{session.user.role==='ADMIN' && <a href="/admin" className="text-green-600">Admin &rarr;</a>}</div>
        <CreateBrandForm currentCount={brands.length} />
        <BrandList brands={brands} />
    </div>
}
