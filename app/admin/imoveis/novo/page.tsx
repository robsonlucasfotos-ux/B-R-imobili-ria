import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Save } from 'lucide-react'
import Link from 'next/link'

export default function NovoImovelPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/imoveis">
            <Button variant="outline" size="icon" type="button">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Novo Imóvel</h1>
        </div>
        <Button className="font-bold">
          <Save className="w-4 h-4 mr-2" />
          Salvar Imóvel
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Informações Principais</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div>
                <label className="text-sm font-medium mb-1 block">Título do Anúncio</label>
                <Input placeholder="Ex: Lindo Apartamento com Vista Panorâmica" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Código (Referência)</label>
                  <Input placeholder="REF001" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Finalidade</label>
                  <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option value="sale">Venda</option>
                    <option value="rent">Locação</option>
                    <option value="both">Ambos</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Tipo do Imóvel</label>
                  <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option value="apartment">Apartamento</option>
                    <option value="house">Casa</option>
                    <option value="commercial">Comercial</option>
                    <option value="land">Terreno</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Status</label>
                  <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option value="active">Ativo</option>
                    <option value="inactive">Inativo (Rascunho)</option>
                    <option value="sold">Vendido</option>
                    <option value="rented">Alugado</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Descrição Longa</label>
                <textarea 
                  className="flex min-h-[150px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Escreva sobre as características, diferenciais e encantos deste imóvel..."
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Composição</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Área Útil (m²)</label>
                  <Input type="number" placeholder="100" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Quartos</label>
                  <Input type="number" placeholder="0" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Suítes</label>
                  <Input type="number" placeholder="0" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Banheiros</label>
                  <Input type="number" placeholder="0" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Vagas</label>
                  <Input type="number" placeholder="0" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Valores</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div>
                <label className="text-sm font-medium mb-1 block">Valor de Venda (R$)</label>
                <Input placeholder="1.000.000,00" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Valor de Locação (R$)</label>
                <Input placeholder="5.000,00" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Condomínio (R$)</label>
                <Input placeholder="1.200,00" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">IPTU Anual (R$)</label>
                <Input placeholder="3.000,00" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Localização</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div>
                <label className="text-sm font-medium mb-1 block">Cidade</label>
                <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                  <option>Cuiabá</option>
                  <option>Campo Grande</option>
                  <option>Goiânia</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Bairro</label>
                <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                  <option>Goiabeiras</option>
                  <option>Centro Sul</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Endereço Completo</label>
                <Input placeholder="Rua das Flores, 123" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
