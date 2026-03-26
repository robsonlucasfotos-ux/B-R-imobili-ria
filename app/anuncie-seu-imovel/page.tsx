import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function AnunciePage() {
  return (
    <div className="min-h-screen bg-muted/20 py-16">
      <div className="container px-4 mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">Anuncie seu Imóvel</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Venda ou alugue seu imóvel com rapidez e segurança. Nossa equipe de especialistas cuidará de tudo para você.
          </p>
        </div>

        <Card className="shadow-lg border-border">
          <CardContent className="p-8">
            <form className="space-y-6">
              <div className="space-y-4">
                <h2 className="text-xl font-bold font-serif border-b pb-2">Seus Dados Pessoais</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Nome Completo *</label>
                    <Input placeholder="Ex: João da Silva" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Telefone / WhatsApp *</label>
                    <Input placeholder="(00) 00000-0000" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-sm font-medium mb-1 block">E-mail</label>
                    <Input type="email" placeholder="joao@exemplo.com" />
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <h2 className="text-xl font-bold font-serif border-b pb-2">Dados Básicos do Imóvel</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Finalidade *</label>
                    <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                      <option value="">Selecione...</option>
                      <option value="sale">Venda</option>
                      <option value="rent">Locação</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Tipo de Imóvel *</label>
                    <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                      <option value="">Selecione...</option>
                      <option value="apartment">Apartamento</option>
                      <option value="house">Casa</option>
                      <option value="commercial">Comercial</option>
                      <option value="land">Terreno</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-sm font-medium mb-1 block">Endereço (Bairro e Cidade) *</label>
                    <Input placeholder="Ex: Bairro Goiabeiras, Cuiabá" />
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Button type="button" size="lg" className="w-full h-14 font-bold text-lg">
                  Enviar Dados
                </Button>
                <p className="text-xs text-center text-muted-foreground mt-4">
                  Ao enviar, um de nossos especialistas entrará em contato em até 24h para finalizar o cadastro e avaliação do seu imóvel.
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
