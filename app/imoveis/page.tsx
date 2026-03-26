import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, MapPin, Home } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function ImoveisPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-1/4">
          <div className="sticky top-24 bg-card rounded-xl border border-border p-6 shadow-sm">
            <h2 className="font-serif font-bold text-lg mb-6 text-card-foreground">Filtros</h2>
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium mb-2 block text-muted-foreground">Finalidade</label>
                <div className="flex space-x-2">
                  <Button variant="default" size="sm" className="w-1/2">Venda</Button>
                  <Button variant="outline" size="sm" className="w-1/2">Aluguel</Button>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium mb-2 block text-muted-foreground">Buscar</label>
                <div className="relative">
                  <Input placeholder="Código ou bairro" className="pl-9" />
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium mb-2 block text-muted-foreground">Tipo de Imóvel</label>
                <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                  <option>Todos</option>
                  <option>Apartamento</option>
                  <option>Casa</option>
                  <option>Casa em Condomínio</option>
                  <option>Terreno</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block text-muted-foreground">Quartos</label>
                <div className="flex justify-between">
                  {[1, 2, 3, '4+'].map(q => (
                    <Button key={q} variant="outline" size="icon-sm" className="h-10 w-10 text-xs">{q}</Button>
                  ))}
                </div>
              </div>

              <Button className="w-full font-bold">Aplicar Filtros</Button>
            </div>
          </div>
        </aside>

        {/* Listings */}
        <main className="w-full md:w-3/4">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-serif font-bold text-primary">Imóveis Disponíveis <span className="text-muted-foreground text-lg font-normal">(120 resultados)</span></h1>
            <select className="rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
              <option>Relevância</option>
              <option>Menor Preço</option>
              <option>Maior Preço</option>
              <option>Mais Recentes</option>
            </select>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <Card key={item} className="overflow-hidden group hover:shadow-lg transition-all">
                <Link href={`/imovel/ref00${item}`}>
                  <div className="relative h-56 overflow-hidden bg-muted">
                    <Image 
                      src={`https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop`} 
                      alt="Imóvel" 
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider">
                      Venda
                    </div>
                    <div className="absolute bottom-3 left-4 right-4 text-white drop-shadow-md">
                      <p className="font-bold text-xl">R$ 850.000</p>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-bold text-lg mb-2 line-clamp-1 group-hover:text-primary transition-colors">Apartamento no Goiabeiras</h3>
                    <div className="flex items-center text-muted-foreground text-sm mb-4">
                      <MapPin className="h-4 w-4 mr-1 shrink-0" />
                      <span className="truncate">Goiabeiras, Cuiabá - MT</span>
                    </div>
                    <div className="flex justify-between text-sm border-t pt-4">
                      <span className="flex items-center"><Home className="h-4 w-4 mr-1"/> 3 Quartos (1 suíte)</span>
                      <span>110 m²</span>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
          
          {/* Pagination */}
          <div className="flex justify-center mt-12 gap-2">
            <Button variant="outline" disabled>Anterior</Button>
            <Button variant="default">1</Button>
            <Button variant="outline">2</Button>
            <Button variant="outline">3</Button>
            <Button variant="outline">Próximo</Button>
          </div>
        </main>
      </div>
    </div>
  )
}
