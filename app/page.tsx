import Link from 'next/link'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Search, MapPin, Home, Key, TrendingUp, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import Image from 'next/image'

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center bg-gray-900 border-b">
        {/* Background Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

        <div className="container relative z-10 px-4 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 drop-shadow-md">
            Encontre o Imóvel dos <span className="text-secondary">Seus Sonhos</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl drop-shadow">
            A B&R Brito Junior Imobiliária oferece as melhores opções de casas, apartamentos e terrenos com exclusividade e segurança.
          </p>

          {/* Quick Search */}
          <div className="w-full max-w-4xl bg-background/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-border/50">
            <form className="flex flex-col md:flex-row gap-4 items-center">
              <div className="flex-1 w-full relative">
                <Input 
                  placeholder="Buscar por cidade, bairro ou código" 
                  className="pl-10 h-12 bg-background border-none ring-1 ring-border"
                />
                <Search className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" />
              </div>
              <div className="flex gap-4 w-full md:w-auto">
                <select className="flex h-12 w-full md:w-[150px] items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                  <option value="">Status</option>
                  <option value="sale">Comprar</option>
                  <option value="rent">Alugar</option>
                </select>
                <select className="flex h-12 w-full md:w-[150px] items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                  <option value="">Tipo</option>
                  <option value="apartment">Apartamento</option>
                  <option value="house">Casa</option>
                  <option value="commercial">Comercial</option>
                </select>
              </div>
              <Button type="submit" size="lg" className="w-full md:w-auto h-12 font-bold px-8">
                Buscar
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Differentials Section */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-primary mb-4">Por que escolher a B&R?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Nosso compromisso é com a sua satisfação. Oferecemos um serviço premium do início ao fim da sua jornada imobiliária.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: "Segurança Jurídica", desc: "Processo transparente e assessoria completa." },
              { icon: Key, title: "Imóveis Exclusivos", desc: "Acesso às melhores opções não listadas no mercado comum." },
              { icon: TrendingUp, title: "Assessoria de Investimento", desc: "Análise de mercado para garantir sua melhor rentabilidade." }
            ].map((item, i) => (
              <Card key={i} className="border-none shadow-sm bg-background hover:shadow-md transition-shadow">
                <CardContent className="pt-6 flex flex-col items-center text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary">
                    <item.icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-20">
        <div className="container px-4 mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-serif font-bold text-primary mb-2">Imóveis em Destaque</h2>
              <p className="text-muted-foreground">Selecionados especialmente para você.</p>
            </div>
            <Link href="/imoveis" className={cn(buttonVariants({ variant: "outline" }), "hidden md:inline-flex")}>
              Ver todos
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Real data will come from DB, using placeholders for layout check */}
            {[1, 2, 3].map((item) => (
              <Card key={item} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className="relative h-64 overflow-hidden bg-muted">
                  <Image 
                    src={`https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop`} 
                    alt="Imóvel" 
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider">
                    Venda
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <div className="text-white drop-shadow-md">
                      <p className="font-bold text-xl">R$ 1.200.000</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                </div>
                <CardContent className="p-5">
                  <h3 className="font-bold text-lg mb-2 line-clamp-1 group-hover:text-primary transition-colors">Casa de Luxo em Alphaville</h3>
                  <div className="flex items-center text-muted-foreground text-sm mb-4">
                    <MapPin className="h-4 w-4 mr-1 shrink-0" />
                    <span className="truncate">Alphaville, Cuiabá - MT</span>
                  </div>
                  <div className="flex justify-between text-sm border-t pt-4">
                    <span className="flex items-center"><Home className="h-4 w-4 mr-1"/> 4 Quartos</span>
                    <span>350 m²</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/imoveis" className={buttonVariants({ variant: "outline", className: "w-full" })}>
              Ver todos os imóveis
            </Link>
          </div>
        </div>
      </section>

      {/* Owner CTA Section */}
      <section className="py-24 bg-primary text-secondary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558036117-15d82a90b9b1?q=80&w=2070&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-luminosity" />
        <div className="container relative z-10 px-4 mx-auto md:flex md:items-center md:justify-between text-center md:text-left">
          <div className="md:w-2/3 mb-8 md:mb-0">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">Quer vender seu imóvel mais rápido?</h2>
            <p className="text-lg text-primary-foreground/80 max-w-xl">
              Anuncie com a B&R e garanta uma avaliação justa, anúncios profissionais e alcance aos melhores compradores da região.
            </p>
          </div>
          <div>
            <Link href="/anuncie-seu-imovel" className={cn(buttonVariants({ size: "lg", variant: "secondary" }), "font-bold text-base px-10 h-14")}>
              Anuncie Seu Imóvel
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
