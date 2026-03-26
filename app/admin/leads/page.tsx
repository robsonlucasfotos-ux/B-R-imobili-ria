import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'

export default function AdminLeadsPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Gestão de Leads</h1>
      </div>

      <Card>
        <CardHeader className="py-4 border-b">
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg">Todos os Leads</CardTitle>
            <div className="relative w-64">
              <Input placeholder="Buscar por nome, email ou telefone..." className="pl-9" />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/50 text-muted-foreground uppercase text-xs">
                <tr>
                  <th className="px-6 py-4 font-medium">Data</th>
                  <th className="px-6 py-4 font-medium">Nome</th>
                  <th className="px-6 py-4 font-medium">Contato</th>
                  <th className="px-6 py-4 font-medium">Origem/Interesse</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {[
                  { origin: 'Formulário Site', status: 'Novo', statusColor: 'bg-blue-100 text-blue-800' },
                  { origin: 'REF001 - WhatsApp', status: 'Em Contato', statusColor: 'bg-yellow-100 text-yellow-800' },
                  { origin: 'Página de Captura (Anunciar)', status: 'Qualificado', statusColor: 'bg-purple-100 text-purple-800' },
                  { origin: 'REF003 - Contato E-mail', status: 'Fechado', statusColor: 'bg-green-100 text-green-800' },
                  { origin: 'Formulário Site', status: 'Perdido', statusColor: 'bg-gray-100 text-gray-800' },
                ].map((item, i) => (
                  <tr key={i} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 text-muted-foreground whitespace-nowrap">24 Out, 2026</td>
                    <td className="px-6 py-4 font-medium">João {i} Silva</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span>(65) 99999-000{i}</span>
                        <span className="text-xs text-muted-foreground">joao{i}@email.com</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">{item.origin}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.statusColor} dark:opacity-80`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <select className="border rounded px-2 py-1 text-xs">
                         <option>Mudar Status</option>
                         <option>Novo</option>
                         <option>Em Contato</option>
                         <option>Qualificado</option>
                         <option>Fechado</option>
                         <option>Perdido</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
