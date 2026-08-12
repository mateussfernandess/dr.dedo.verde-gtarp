"use client"
import { useRef, useState } from "react"
import { createUser } from "./actions/users"
import { UserPlus } from "lucide-react"
export default function CreateUserForm() {
    const formRef = useRef<HTMLFormElement>(null); const [error, setError] = useState(""); const [isLoading, setIsLoading] = useState(false);
    async function action(data: FormData) { setIsLoading(true); setError(""); const res = await createUser(data); if (res?.error) setError(res.error); else formRef.current?.reset(); setIsLoading(false) }
    return (
        <div className="bg-white shadow rounded-lg p-6"><h3 className="text-lg font-medium mb-4 flex gap-2"><UserPlus/>Cadastrar Usuário</h3>
            <form ref={formRef} action={action} className="space-y-4">
                {error && <div className="text-red-500">{error}</div>}
                <div className="grid grid-cols-2 gap-4"><input name="name" placeholder="Nome" className="border p-2 rounded"/><input name="email" type="email" placeholder="Email" required className="border p-2 rounded"/></div>
                <input name="password" type="password" placeholder="Senha" required className="border p-2 rounded w-full"/>
                <button type="submit" disabled={isLoading} className="bg-green-600 text-white p-2 rounded">{isLoading?'...':'Cadastrar'}</button>
            </form>
        </div>
    )
}
