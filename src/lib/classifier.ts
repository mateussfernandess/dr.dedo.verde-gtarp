type StrainStats = { yield: number; speed: number; seeds: number; value: number; potency: number; waterEconomy: number; fertEconomy: number; nutriEconomy: number; }
export function classifyStrain(stats: StrainStats) {
    const { yield: y, value, potency, seeds, waterEconomy, fertEconomy, nutriEconomy } = stats;
    if (y >= 1 && value >= 1 && potency >= 1) return { label: '💰 Lucro', color: 'bg-yellow-100 text-yellow-800' }
    if (potency === 3) return { label: '⚡ Potência', color: 'bg-purple-100 text-purple-800' }
    if (seeds >= 2) return { label: '🔄 Multiplicadora', color: 'bg-blue-100 text-blue-800' }
    if (waterEconomy >= 2 || fertEconomy >= 2 || nutriEconomy >= 2) return { label: '🛡️ Suporte', color: 'bg-green-100 text-green-800' }
    const sum = Object.values(stats).reduce((a, b) => a + b, 0);
    if (sum < 0) return { label: '📦 Descarte', color: 'bg-gray-100 text-gray-800' }
    return { label: '⚪ Comum', color: 'bg-slate-100 text-slate-800' }
}
