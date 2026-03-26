import Link from 'next/link'

export function Footer() {
  return (
    <footer className="w-full border-t bg-background">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-primary">B&R Imobiliária</h3>
            <p className="text-sm text-muted-foreground">
              Ajudando você a encontrar o imóvel dos seus sonhos com confiança e transparência.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary">Início</Link></li>
              <li><Link href="/imoveis" className="hover:text-primary">Imóveis</Link></li>
              <li><Link href="/sobre" className="hover:text-primary">Sobre Nós</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/politica-de-privacidade" className="hover:text-primary">Política de Privacidade</Link></li>
              <li><Link href="/termos" className="hover:text-primary">Termos de Uso</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>contato@brimobiliaria.com.br</li>
              <li>(65) 99999-9999</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} B&R Brito Junior Imobiliária. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
