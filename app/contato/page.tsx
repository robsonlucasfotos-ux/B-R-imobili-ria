import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin, Phone, Mail } from 'lucide-react'

export default function ContatoPage() {
  return (
    <div className="min-h-screen py-16 bg-muted/10">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">Fale Conosco</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estamos prontos para tirar todas as suas dúvidas. Entre em contato por telefone, e-mail ou faça-nos uma visita.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-none shadow-sm">
              <CardContent className="p-6 flex items-start space-x-4">
                <MapPin className="w-8 h-8 text-primary shrink-0" />
                <div>
                  <h3 className="font-bold mb-1">Nosso Endereço</h3>
                  <p className="text-sm text-muted-foreground">Av. Getúlio Vargas, 1000 - Centro<br/>Cuiabá - MT, 78000-000</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-sm">
              <CardContent className="p-6 flex items-start space-x-4">
                <Phone className="w-8 h-8 text-primary shrink-0" />
                <div>
                  <h3 className="font-bold mb-1">Telefone / WhatsApp</h3>
                  <p className="text-sm text-muted-foreground">+55 (65) 99999-9999<br/>+55 (65) 3333-3333</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardContent className="p-6 flex items-start space-x-4">
                <Mail className="w-8 h-8 text-primary shrink-0" />
                <div>
                  <h3 className="font-bold mb-1">E-mail</h3>
                  <p className="text-sm text-muted-foreground">contato@brimobiliaria.com.br</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="border-none shadow-sm h-full">
              <CardContent className="p-8">
                <h3 className="text-2xl font-serif font-bold mb-6">Envie uma mensagem</h3>
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-1 block">Nome Completo</label>
                      <Input placeholder="Seu nome" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">Telefone</label>
                      <Input placeholder="(00) 00000-0000" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">E-mail</label>
                    <Input type="email" placeholder="Seu e-mail" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Mensagem</label>
                    <textarea 
                      className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder="Como podemos te ajudar?"
                    />
                  </div>
                  <Button type="button" size="lg" className="h-12 w-full md:w-auto px-10">Enviar Mensagem</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
