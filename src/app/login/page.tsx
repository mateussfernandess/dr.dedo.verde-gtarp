"use client"
import { signIn } from "next-auth/react"
import { useRouter, useSearchParams } from "next/navigation"
import { useState, Suspense } from "react"
import { Sprout, Loader2 } from "lucide-react"
function LoginForm() {
  const router = useRouter(); const searchParams = useSearchParams();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [error, setError] = useState(""); const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setIsLoading(true); setError("");
    try {
      const res = await signIn("credentials", { email, password, redirect: false })
      if (res?.error) { setError("Credenciais inválidas"); return }
      router.push(searchParams.get("from") || "/dashboard"); router.refresh()
    } catch { setError("Erro") } finally { setIsLoading(false) }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full p-8 bg-white rounded-xl shadow-lg">
        <div className="text-center mb-8"><Sprout className="mx-auto h-12 w-12 text-green-600" /><h2 className="mt-6 text-3xl font-bold text-gray-900">Dr. Dedo Verde</h2></div>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <div role="alert" className="bg-red-50 text-red-500 p-3 rounded-md text-sm text-center">{error}</div>}
          <div>
            <label htmlFor="email" className="sr-only">Email</label>
            <input id="email" type="email" required value={email} onChange={e=>setEmail(e.target.value)} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="Email" />
          </div>
          <div>
            <label htmlFor="password" className="sr-only">Senha</label>
            <input id="password" type="password" required value={password} onChange={e=>setPassword(e.target.value)} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="Senha" />
          </div>
          <button type="submit" disabled={isLoading} className="w-full py-2 px-4 bg-green-600 hover:bg-green-700 text-white rounded-md flex justify-center items-center disabled:opacity-70 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2">
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" aria-label="Carregando..." /> : "Entrar"}
          </button>
        </form>
      </div>
    </div>
  )
}
export default function LoginPage() { return <Suspense fallback={<div>Loading...</div>}><LoginForm /></Suspense> }
