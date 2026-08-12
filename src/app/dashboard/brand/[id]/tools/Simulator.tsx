"use client"

import { useState } from "react"
import { Dna } from "lucide-react"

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
    { key: "waterEconomy", label: "Eco Água" },
    { key: "fertEconomy", label: "Eco Fert" },
    { key: "nutriEconomy", label: "Eco Nutri" },
] as const

export default function Simulator({ strains }: { strains: Strain[] }) {
    const [fatherId, setFatherId] = useState("")
    const [motherId, setMotherId] = useState("")

    const father = strains.find(s => s.id === fatherId)
    const mother = strains.find(s => s.id === motherId)

    function simulate(attr: keyof Omit<Strain, 'id' | 'name'>) {
        if (!father || !mother) return null

        const avg = (father[attr] + mother[attr]) / 2

        const worst = Math.max(-3, Math.floor(avg) - 1)
        const average = Math.round(avg)
        const best = Math.min(3, Math.ceil(avg) + 1)

        return { worst, average, best }
    }

    return (
        <div className="bg-white shadow sm:rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center gap-2">
                <Dna className="h-5 w-5 text-blue-600" />
                Simulador de Cruzamentos (Calculadora RNG)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Cepa Pai</label>
                    <select
                        value={fatherId}
                        onChange={(e) => setFatherId(e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border bg-white"
                    >
                        <option value="">Selecione o Pai...</option>
                        {strains.map(s => <option key={`f-${s.id}`} value={s.id}>{s.name}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Cepa Mãe</label>
                    <select
                        value={motherId}
                        onChange={(e) => setMotherId(e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 sm:text-sm px-3 py-2 border bg-white"
                    >
                        <option value="">Selecione a Mãe...</option>
                        {strains.map(s => <option key={`m-${s.id}`} value={s.id}>{s.name}</option>)}
                    </select>
                </div>
            </div>

            {father && mother && (
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-4 py-3 border-b flex justify-between items-center">
                        <span className="font-semibold text-gray-700">Previsão Genética do Filho</span>
                    </div>
                    <div className="p-4 overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                                <tr>
                                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Atributo</th>
                                    <th className="px-3 py-2 text-center text-xs font-medium text-blue-500 uppercase">Pai</th>
                                    <th className="px-3 py-2 text-center text-xs font-medium text-pink-500 uppercase">Mãe</th>
                                    <th className="px-3 py-2 text-center text-xs font-medium text-red-500 uppercase">Pior Cenário</th>
                                    <th className="px-3 py-2 text-center text-xs font-medium text-yellow-600 uppercase">Médio</th>
                                    <th className="px-3 py-2 text-center text-xs font-medium text-green-600 uppercase">Melhor Cenário</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {ATTRIBUTES.map(attr => {
                                    const result = simulate(attr.key)
                                    if (!result) return null
                                    return (
                                        <tr key={attr.key}>
                                            <td className="px-3 py-2 whitespace-nowrap text-sm font-medium text-gray-900">{attr.label}</td>
                                            <td className="px-3 py-2 whitespace-nowrap text-sm text-center font-mono text-gray-500">{father[attr.key] > 0 ? '+'+father[attr.key] : father[attr.key]}</td>
                                            <td className="px-3 py-2 whitespace-nowrap text-sm text-center font-mono text-gray-500">{mother[attr.key] > 0 ? '+'+mother[attr.key] : mother[attr.key]}</td>
                                            <td className="px-3 py-2 whitespace-nowrap text-sm text-center font-mono text-red-600">{result.worst > 0 ? '+'+result.worst : result.worst}</td>
                                            <td className="px-3 py-2 whitespace-nowrap text-sm text-center font-mono font-bold text-yellow-600">{result.average > 0 ? '+'+result.average : result.average}</td>
                                            <td className="px-3 py-2 whitespace-nowrap text-sm text-center font-mono text-green-600">{result.best > 0 ? '+'+result.best : result.best}</td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    )
}
