import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { MapPin, BedDouble, Bath, Car, Maximize, CheckCircle2, Share2, Heart } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import Image from 'next/image'

export default async function PropertyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <div className="bg-muted/10 pb-20">
      {/* Title & Price Header */}
      <div className="bg-background pt-8 pb-6 border-b">
        <div className="container px-4 mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider">Venda</span>
              <span className="text-sm text-muted-foreground font-mono">Cód: {slug.toUpperCase()}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Apartamento Alto Padrão</h1>
            <div className="flex items-center text-muted-foreground mt-2">
              <MapPin className="h-4 w-4 mr-2" />
              Goiabeiras, Cuiabá - MT
            </div>
          </div>
          <div className="flex flex-col items-end w-full md:w-auto mt-4 md:mt-0">
            <div className="text-3xl font-bold text-primary mb-3">R$ 1.500.000</div>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" className="h-10 w-10"><Share2 className="h-4 w-4" /></Button>
              <Button variant="outline" size="icon" className="h-10 w-10"><Heart className="h-4 w-4" /></Button>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Placeholder */}
      <div className="container px-4 mx-auto py-6">
        <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[400px] md:h-[500px] rounded-xl overflow-hidden">
          <div className="col-span-4 md:col-span-2 row-span-2 bg-muted relative">
            <Image src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop" fill className="object-cover" alt="Main" />
          </div>
          <div className="col-span-2 md:col-span-1 row-span-1 bg-muted">
            <Image src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop" fill className="object-cover" alt="Thumb" />
          </div>
          <div className="col-span-2 md:col-span-1 row-span-1 bg-muted">
            <Image src="https://images.unsplash.com/photo-1502672260266-1c1de2d93688?q=80&w=1980&auto=format&fit=crop" fill className="object-cover" alt="Thumb" />
          </div>
          <div className="col-span-2 md:col-span-1 row-span-1 bg-muted">
            <Image src="https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=80&w=1968&auto=format&fit=crop" fill className="object-cover" alt="Thumb" />
          </div>
          <div className="col-span-2 md:col-span-1 row-span-1 bg-muted relative">
            <Image src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop" fill className="object-cover" alt="Thumb" />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center cursor-pointer hover:bg-black/40 transition-colors">
              <span className="text-white font-medium">+12 Fotos</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container px-4 mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          
          {/* Ficha Técnica */}
          <Card className="border-border shadow-sm">
            <CardContent className="p-6">
              <h2 className="text-xl font-serif font-bold mb-6">Ficha Técnica</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex flex-col items-center p-4 bg-muted/50 rounded-lg">
                  <Maximize className="h-6 w-6 text-primary mb-2" />
                  <span className="text-sm text-muted-foreground">Área Útil</span>
                  <span className="font-bold">150 m²</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-muted/50 rounded-lg">
                  <BedDouble className="h-6 w-6 text-primary mb-2" />
                  <span className="text-sm text-muted-foreground">Quartos</span>
                  <span className="font-bold">3 (2 Suítes)</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-muted/50 rounded-lg">
                  <Bath className="h-6 w-6 text-primary mb-2" />
                  <span className="text-sm text-muted-foreground">Banheiros</span>
                  <span className="font-bold">4</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-muted/50 rounded-lg">
                  <Car className="h-6 w-6 text-primary mb-2" />
                  <span className="text-sm text-muted-foreground">Vagas</span>
                  <span className="font-bold">2</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Descrição */}
          <Card className="border-border shadow-sm">
            <CardContent className="p-6">
              <h2 className="text-xl font-serif font-bold mb-4">Descrição do Imóvel</h2>
              <div className="prose prose-sm md:prose-base max-w-none text-muted-foreground">
                <p>Belíssimo apartamento de alto padrão localizado na região mais valorizada da cidade. Com acabamento impecável, este imóvel oferece todo o conforto e exclusividade que sua família merece.</p>
                <p>A vista panorâmica é um dos pontos altos deste imóvel, além da sua infraestrutura de lazer estilo resort club.</p>
              </div>
            </CardContent>
          </Card>

          {/* Características */}
          <Card className="border-border shadow-sm">
            <CardContent className="p-6">
              <h2 className="text-xl font-serif font-bold mb-6">Características & Conforto</h2>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                {['Piscina Aquecida', 'Churrasqueira na Varanda', 'Academia Equipada', 'Salão de Festas', 'Portaria 24h', 'Ar Condicionado Central'].map(feature => (
                  <div key={feature} className="flex items-center text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mr-2 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Sticky Lead Form */}
        <aside className="relative">
          <div className="sticky top-24">
            <Card className="border-primary/20 shadow-lg overflow-hidden">
              <div className="bg-primary p-4 text-center">
                <h3 className="text-xl font-serif font-bold text-primary-foreground">Ficou Interessado?</h3>
                <p className="text-primary-foreground/80 text-sm">Fale com um corretor agora mesmo.</p>
              </div>
              <CardContent className="p-6 space-y-4">
                <Link 
                  href="https://wa.me/55000000000" 
                  target="_blank"
                  className={cn(buttonVariants({ variant: 'default', size: 'lg' }), "w-full bg-green-500 hover:bg-green-600 text-white font-bold h-12")}
                >
                  Mensagem no WhatsApp
                </Link>
                <div className="relative flex items-center py-4">
                  <div className="flex-grow border-t border-muted"></div>
                  <span className="flex-shrink-0 mx-4 text-muted-foreground text-xs uppercase">Ou envie um e-mail</span>
                  <div className="flex-grow border-t border-muted"></div>
                </div>
                <form className="space-y-4">
                  <div>
                    <Input placeholder="Seu nome completo" className="bg-muted/50" />
                  </div>
                  <div>
                    <Input placeholder="E-mail" type="email" className="bg-muted/50" />
                  </div>
                  <div>
                    <Input placeholder="Telefone / Celular" className="bg-muted/50" />
                  </div>
                  <Button className="w-full font-bold h-12">Agendar Visita</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </aside>
      </div>
    </div>
  )
}
