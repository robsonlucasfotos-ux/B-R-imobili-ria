import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function ConfigPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Configurações Gerais</h1>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Informações de Contato Oficiais</CardTitle>
            <CardDescription>Estes dados serão usados para alimentar scripts e links gerados no site.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Número de WhatsApp Oficial (Apenas números)</label>
                  <Input defaultValue="5565999999999" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">E-mail de Contato Comercial</label>
                  <Input defaultValue="contato@brimobiliaria.com.br" />
                </div>
              </div>
              <Button>Salvar Contatos</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>SEO Base e Analytics</CardTitle>
            <CardDescription>Tokens e configurações para marketing e busca orgânica.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
               <div>
                <label className="text-sm font-medium mb-1 block">Google Analytics (G-XXXXXXX)</label>
                <Input placeholder="G-" />
              </div>
               <div>
                <label className="text-sm font-medium mb-1 block">Meta Pixel ID</label>
                <Input placeholder="ID" />
              </div>
              <Button>Salvar SEO</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
