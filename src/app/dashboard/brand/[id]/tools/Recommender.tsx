"use client"

import { useState } from "react"
import { Search, Sparkles } from "lucide-react"

type Strain = {
    id: string
    name: string
    yield: number
    speed: number
    seeds: number
    value: number
    potency: number
    waterEconomy: number
    fertEconomy: number
    nutriEconomy: number
}

const ATTRIBUTES = [
    { key: "yield", label: "Rendimento" },
    { key: "speed", label: "Velocidade" },
    { key: "seeds", label: "Sementes" },
    { key: "value", label: "Valor" },
    { key: "potency", label: "Potência" },
    { key: "waterEconomy", label: "Economia Água" },
    { key: "fertEconomy", label: "Economia Fertilizante" },
    { key: "nutriEconomy", label: "Economia Nutrientes" },
] as const

export default function Recommender({ strains }: { strains: Strain[] }) {
    const [targetAttr, setTargetAttr] = useState<keyof Omit<Strain, 'id' | 'name'> | "">("")
    const [baseStrainId, setBaseStrainId] = useState("")

    const recommendations = (() => {
        if (!targetAttr || !baseStrainId) return []

        return strains
            .filter(s => s.id !== baseStrainId)
            .filter(s => s[targetAttr] > 0)
            .sort((a, b) => b[targetAttr] - a[targetAttr])
            .slice(0, 3)
    })()

    return (
        <div className="bg-white shadow sm:rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-amber-500" />
                Recomendador de Combinações
            </h3>

            <p className="text-sm text-gray-500 mb-6">
                Selecione uma cepa base e o defeito que você quer corrigir (atributo que deseja aumentar). O sistema irá varrer seu inventário e recomendar a melhor matriz de suporte.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Cepa Base (Que precisa de correção)</label>
                    <select
                        value={baseStrainId}
                        onChange={(e) => setBaseStrainId(e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500 sm:text-sm px-3 py-2 border bg-white"
                    >
                        <option value="">Selecione a Cepa...</option>
                        {strains.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Atributo a Melhorar</label>
                    <select
                        value={targetAttr}
                        onChange={(e) => setTargetAttr(e.target.value as any)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500 sm:text-sm px-3 py-2 border bg-white"
                    >
                        <option value="">Selecione o Atributo...</option>
                        {ATTRIBUTES.map(a => <option key={a.key} value={a.key}>{a.label}</option>)}
                    </select>
                </div>
            </div>

            {targetAttr && baseStrainId && (
                <div className="bg-amber-50 rounded-lg p-6 border border-amber-200">
                    <h4 className="text-sm font-bold text-amber-900 mb-4 flex items-center">
                        <Search className="h-4 w-4 mr-2" />
                        Melhores Matrizes de Suporte Encontradas:
                    </h4>

                    {recommendations.length > 0 ? (
                        <div className="space-y-3">
                            {recommendations.map((rec, index) => (
                                <div key={rec.id} className="bg-white p-3 rounded shadow-sm flex justify-between items-center border border-amber-100">
                                    <div>
                                        <span className="font-medium text-gray-900">#{index + 1} {rec.name}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <span className="text-xs text-gray-500 mr-2">{ATTRIBUTES.find(a=>a.key===targetAttr)?.label}:</span>
                                        <span className="font-mono font-bold text-green-600 bg-green-100 px-2 py-1 rounded">+{rec[targetAttr]}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-amber-800">
                            Não encontramos nenhuma outra cepa no seu inventário com valor positivo para este atributo. Você precisará encontrar uma nova genética no jogo.
                        </p>
                    )}
                </div>
            )}
        </div>
    )
}
