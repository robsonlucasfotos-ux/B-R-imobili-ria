import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default async function CityLandingPage({ params }: { params: Promise<{ cidade: string }> }) {
  const { cidade } = await params;
  const formattedCity = cidade.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

  return (
    <div className="min-h-screen">
      {/* City Hero */}
      <section className="bg-primary/5 py-16 border-b">
        <div className="container px-4 mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            Imóveis em {formattedCity}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Descubra as melhores opções de casas e apartamentos para compra ou locação em {formattedCity}. A B&R Imobiliária tem exclusividade nos melhores bairros da região.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="px-8">Ver Imóveis à Venda</Button>
            <Button size="lg" variant="outline" className="px-8">Ver para Locação</Button>
          </div>
        </div>
      </section>

      {/* Grid of properties in this city */}
      <section className="py-16">
        <div className="container px-4 mx-auto">
          <h2 className="text-2xl font-serif font-bold mb-8">Destaques em {formattedCity}</h2>
          <div className="grid md:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Placeholder cards */}
            {[1, 2, 3, 4].map((item) => (
              <Card key={item} className="overflow-hidden group hover:shadow-lg transition-all">
                <Link href={`/imovel/ref-${item}`}>
                  <div className="relative h-48 bg-muted">
                    <Image src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop" fill className="object-cover" alt="Imovel" />
                    <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-bold uppercase">Venda</div>
                    <div className="absolute bottom-2 left-3 right-3 text-white drop-shadow-md">
                      <p className="font-bold text-lg">R$ 450.000</p>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold mb-1 line-clamp-1 group-hover:text-primary transition-colors">Casa em Condomínio</h3>
                    <div className="flex items-center text-muted-foreground text-xs mb-3">
                      <MapPin className="h-3 w-3 mr-1" />
                      <span className="truncate">{formattedCity}</span>
                    </div>
                    <div className="flex justify-between text-xs border-t pt-3">
                      <span>3 Quartos</span>
                      <span>120 m²</span>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
