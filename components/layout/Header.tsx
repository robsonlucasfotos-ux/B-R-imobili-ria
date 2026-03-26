import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          {/* Logo Placeholder */}
          <span className="font-serif text-xl font-bold text-primary">B&R Imobiliária</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="/imoveis" className="transition-colors hover:text-primary">Imóveis</Link>
          <Link href="/sobre" className="transition-colors hover:text-primary">Sobre</Link>
          <Link href="/contato" className="transition-colors hover:text-primary">Contato</Link>
          <Link href="/anuncie-seu-imovel" className="transition-colors hover:text-primary">Anuncie seu Imóvel</Link>
        </nav>
        <div className="flex items-center space-x-4">
          <Link 
            href="https://wa.me/55000000000" 
            target="_blank" 
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: 'default' }), "hidden md:inline-flex")}
          >
            Falar no WhatsApp
          </Link>
          {/* Mobile menu toggle goes here */}
        </div>
      </div>
    </header>
  )
}
