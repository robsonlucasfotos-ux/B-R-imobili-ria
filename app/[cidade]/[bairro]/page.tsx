import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default async function NeighborhoodLandingPage({ params }: { params: Promise<{ cidade: string, bairro: string }> }) {
  const { cidade, bairro } = await params;
  const formattedCity = cidade.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  const formattedBairro = bairro.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

  return (
    <div className="min-h-screen">
      <section className="bg-primary/5 py-12 border-b">
        <div className="container px-4 mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-4">
            Imóveis no bairro {formattedBairro}
          </h1>
          <p className="text-lg text-muted-foreground mb-2">
            Em {formattedCity}
          </p>
          <div className="flex justify-center mt-6">
            <Button>Falar com Corretor Especialista</Button>
          </div>
        </div>
      </section>

      <section className="py-16 container px-4 mx-auto">
        <div className="grid md:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <Card key={item} className="overflow-hidden group hover:shadow-lg transition-all">
              <Link href={`/imovel/ref-${item}`}>
                <div className="relative h-48 bg-muted">
                  <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" fill className="object-cover" alt="Imovel" />
                  <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-bold uppercase">Locação</div>
                  <div className="absolute bottom-2 left-3 text-white drop-shadow-md">
                    <p className="font-bold text-lg">R$ 2.500</p>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold mb-1 line-clamp-1 group-hover:text-primary transition-colors">Apartamento Premium</h3>
                  <div className="flex items-center text-muted-foreground text-xs mb-3">
                    <MapPin className="h-3 w-3 mr-1" />
                    <span className="truncate">{formattedBairro}, {formattedCity}</span>
                  </div>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
