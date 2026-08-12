import { classifyStrain } from "@/lib/classifier"
export default function StrainList({ strains }: { strains: any[] }) {
    if (!strains.length) return <div className="p-8 text-center bg-white shadow rounded">Nenhuma cepa</div>
    return <div className="space-y-4">{strains.map(s=>{
        const v = classifyStrain(s)
        return <div key={s.id} className="bg-white p-4 shadow rounded">
            <div className="flex justify-between items-center mb-2">
                <div><h4 className="font-bold">{s.name}</h4><div className="text-xs text-gray-500">Pai: {s.father?.name||'-'} | Mãe: {s.mother?.name||'-'}</div></div>
                <span className={`px-2 py-1 text-xs rounded-full ${v.color}`}>{v.label}</span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 text-center text-xs mb-2">
                <div>Rend<br/>{s.yield}</div><div>Vel<br/>{s.speed}</div><div>Sem<br/>{s.seeds}</div><div>Val<br/>{s.value}</div>
                <div>Pot<br/>{s.potency}</div><div>E.Ag<br/>{s.waterEconomy}</div><div>E.Fe<br/>{s.fertEconomy}</div><div>E.Nu<br/>{s.nutriEconomy}</div>
            </div>
            <div className="flex gap-4 text-xs pt-2 border-t"><span className="text-green-700 bg-green-50 px-2 rounded">Flores: {s.flowerQuantity}</span><span className="text-amber-700 bg-amber-50 px-2 rounded">Sementes: {s.seedQuantity}</span></div>
        </div>
    })}</div>
}
