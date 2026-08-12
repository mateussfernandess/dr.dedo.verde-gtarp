"use client"
import { useState } from "react"
import { GitMerge } from "lucide-react"

type Strain = { id: string, name: string, fatherId: string | null, motherId: string | null, potency: number, yield: number, value: number }

function TreeNode({ strainId, strains, level = 0 }: { strainId: string, strains: Strain[], level?: number }) {
    const strain = strains.find(s => s.id === strainId)
    if (!strain) return null
    return (
        <div className="flex flex-col items-center">
            <div className={`relative bg-white border-2 rounded-lg p-3 shadow-sm w-48 text-center ${level===0?'border-purple-500 shadow-md ring-2 ring-purple-200':'border-gray-200'}`}>
                <div className="font-bold truncate">{strain.name}</div>
                <div className="text-xs text-gray-500 mt-1 flex justify-center gap-2">
                    <span title="Rendimento">📦 {strain.yield}</span><span title="Valor">💰 {strain.value}</span><span title="Potência">⚡ {strain.potency}</span>
                </div>
            </div>
            {(strain.fatherId || strain.motherId) && (
                <div className="flex flex-col items-center">
                    <div className="w-px h-6 bg-gray-300"></div>
                    <div className="w-full flex justify-center border-t-2 border-gray-300 relative" style={{ width: 'calc(100% + 2rem)' }}>
                        {strain.fatherId && (
                            <div className="flex flex-col items-center pt-4 px-4 relative">
                                <div className="absolute top-0 w-px h-4 bg-gray-300"></div>
                                <span className="text-[10px] text-gray-400 absolute top-1 bg-gray-50 px-1">Pai</span>
                                <TreeNode strainId={strain.fatherId} strains={strains} level={level + 1} />
                            </div>
                        )}
                        {strain.motherId && (
                            <div className="flex flex-col items-center pt-4 px-4 relative">
                                <div className="absolute top-0 w-px h-4 bg-gray-300"></div>
                                <span className="text-[10px] text-gray-400 absolute top-1 bg-gray-50 px-1">Mãe</span>
                                <TreeNode strainId={strain.motherId} strains={strains} level={level + 1} />
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}
export default function PedigreeViewer({ strains }: { strains: Strain[] }) {
    const [selectedId, setSelectedId] = useState<string>("")
    return (
        <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="p-6 border-b bg-gray-50 flex justify-between items-center">
                <div className="w-full sm:w-1/3">
                    <label className="block text-sm font-medium mb-1">Selecione uma Cepa Base</label>
                    <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)} className="block w-full border rounded p-2">
                        <option value="">Selecione...</option>{strains.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                </div>
            </div>
            <div className="p-8 overflow-auto min-h-[500px] flex justify-center bg-gray-50">
                {selectedId ? <div className="pb-12"><TreeNode strainId={selectedId} strains={strains} /></div> :
                    <div className="flex flex-col items-center justify-center text-gray-400 h-full mt-20"><GitMerge className="h-16 w-16 mb-4 opacity-20"/><p>Selecione uma cepa acima</p></div>}
            </div>
        </div>
    )
}
