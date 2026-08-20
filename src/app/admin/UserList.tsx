"use client"
import { useTransition } from "react"
import { deleteUser } from "./actions/users"
import { Trash2 } from "lucide-react"
export default function UserList({ users, currentUserId }: { users: any[], currentUserId: string }) {
    const [isPending, startTransition] = useTransition()
    return (
        <div className="mt-8"><h3 className="text-lg font-medium mb-4">Usuários</h3><div className="shadow ring-1 ring-black ring-opacity-5 rounded-lg overflow-hidden">
            <table className="min-w-full divide-y divide-gray-300">
                <thead className="bg-gray-50"><tr><th className="py-3.5 pl-4 pr-3 text-left">Nome</th><th className="px-3 py-3.5 text-left">Email</th><th className="px-3 py-3.5 text-left">Ações</th></tr></thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {users.map(u => (
                        <tr key={u.id}>
                            <td className="py-4 pl-4 pr-3">{u.name||'-'} ({u.role})</td><td className="px-3 py-4">{u.email}</td>
                            <td className="py-4 pl-3 pr-4 text-right">
                                {u.id !== currentUserId && (
                                    <button
                                        onClick={() => confirm('Excluir?') && startTransition(() => { deleteUser(u.id) })}
                                        className="text-red-600 hover:text-red-800 focus-visible:ring-2 focus-visible:ring-red-500 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                        aria-label={`Excluir usuário ${u.name || u.email}`}
                                        title="Excluir usuário"
                                    >
                                        <Trash2 className="h-5 w-5" />
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div></div>
    )
}
