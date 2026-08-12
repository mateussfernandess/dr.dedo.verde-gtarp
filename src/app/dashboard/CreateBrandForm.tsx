"use client"
import { useRef, useState } from "react"
import { createBrand } from "./actions/brands"
export default function CreateBrandForm({ currentCount }: { currentCount: number }) {
    const formRef = useRef<HTMLFormElement>(null); const [error, setError] = useState("");
    if (currentCount >= 5) return <div className="text-yellow-600 mb-4">Limite atingido.</div>
    return (
        <form ref={formRef} action={async(d)=>{const r=await createBrand(d); if(r?.error) setError(r.error); else formRef.current?.reset()}} className="flex gap-4 mb-8">
            <input name="name" required className="border p-2 rounded flex-1" placeholder="Nova Marca" />
            <button type="submit" className="bg-green-600 text-white p-2 rounded">Criar</button>
            {error && <span className="text-red-500">{error}</span>}
        </form>
    )
}
