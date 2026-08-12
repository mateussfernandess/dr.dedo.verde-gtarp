import Link from "next/link"
export default function BrandList({ brands }: { brands: any[] }) {
    return <div className="grid grid-cols-3 gap-4">{brands.map(b=><Link key={b.id} href={`/dashboard/brand/${b.id}`} className="border p-4 rounded bg-white shadow hover:border-gray-400">{b.name} ({b._count.strains})</Link>)}</div>
}
