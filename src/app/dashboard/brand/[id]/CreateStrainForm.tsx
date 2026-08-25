"use client"
import { useState, useRef } from "react"
import { createStrain } from "./actions/strains"
import { Loader2 } from "lucide-react"
const ATTRIBUTES = [
    { key: "yield", label: "Rendimento" }, { key: "speed", label: "Velocidade" }, { key: "seeds", label: "Sementes" }, { key: "value", label: "Valor" },
    { key: "potency", label: "Potência" }, { key: "waterEconomy", label: "Eco Água" }, { key: "fertEconomy", label: "Eco Fert" }, { key: "nutriEconomy", label: "Eco Nutri" },
]
export default function CreateStrainForm({ brandId, existingStrains }: {brandId:string, existingStrains:any[]}) {
    const formRef = useRef<HTMLFormElement>(null); const [stats, setStats] = useState(Object.fromEntries(ATTRIBUTES.map(a => [a.key, 0])));
    const [ocrText, setOcrText] = useState(""); const [isLoading, setIsLoading] = useState(false);
    const [isOcrLoading, setIsOcrLoading] = useState(false);
    return (
        <div className="bg-white shadow p-6 mb-8"><h3 className="text-lg font-medium mb-4">Nova Cepa</h3>
            <div className="mb-4 p-4 border-2 border-dashed text-center">
                <input aria-label="Upload de imagem da cepa para preenchimento automático via OCR" type="file" onChange={async e=>{if(!e.target.files?.[0])return; setIsOcrLoading(true); setOcrText(''); try { const fd=new FormData(); fd.append('image', e.target.files[0]); const r=await fetch('/api/ocr',{method:'POST',body:fd}); const d=await r.json(); setOcrText(d.rawText||''); } finally { setIsOcrLoading(false); } }} />
                {isOcrLoading && <div className="mt-2 text-xs text-gray-500 flex items-center justify-center gap-2"><Loader2 className="h-4 w-4 animate-spin" />Processando imagem...</div>}
                {ocrText && <div className="mt-2 text-xs bg-gray-50 p-2 whitespace-pre-wrap max-h-32 overflow-auto">{ocrText}</div>}
            </div>
            <form ref={formRef} onSubmit={async e=>{e.preventDefault(); setIsLoading(true); const fd=new FormData(e.currentTarget); await createStrain(brandId, Object.fromEntries(fd)); formRef.current?.reset(); setIsLoading(false)}} className="space-y-4">
                <input aria-label="Nome" name="name" required placeholder="Nome" className="border p-2 rounded w-full"/>
                <div className="grid grid-cols-4 gap-2">{ATTRIBUTES.map(a=><div key={a.key}><label className="text-xs">{a.label}</label><input type="number" name={a.key} min="-3" max="3" value={stats[a.key]} onChange={e=>setStats({...stats,[a.key]:parseInt(e.target.value)||0})} aria-label={a.label} className="border p-1 w-full rounded text-center"/></div>)}</div>
                <div className="grid grid-cols-2 gap-4"><input aria-label="Flores" name="flowerQuantity" type="number" defaultValue={0} className="border p-2 rounded" placeholder="Flores"/><input aria-label="Sementes" name="seedQuantity" type="number" defaultValue={0} className="border p-2 rounded" placeholder="Sementes"/></div>
                <div className="grid grid-cols-2 gap-4">
                    <select aria-label="Cepa Pai" name="fatherId" className="border p-2 rounded bg-white"><option value="">Pai...</option>{existingStrains.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select>
                    <select aria-label="Cepa Mãe" name="motherId" className="border p-2 rounded bg-white"><option value="">Mãe...</option>{existingStrains.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select>
                </div>
                <button disabled={isLoading} className="bg-green-600 text-white p-2 rounded w-full flex items-center justify-center gap-2">
                    {isLoading ? <><Loader2 className="h-4 w-4 animate-spin" /> Salvando...</> : "Salvar"}
                </button>
            </form>
        </div>
    )
}
