import Link from 'next/link'
import { Home, LayoutDashboard, Building, Users, Settings, LogOut } from 'lucide-react'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  // We assume /admin/login doesn't use this layout, or we handle it inside the config
  return (
    <div className="flex min-h-screen bg-muted/20">
      {/* Sidebar */}
      <aside className="w-64 bg-primary text-primary-foreground flex flex-col">
        <div className="p-6 border-b border-primary-foreground/10">
          <Link href="/admin" className="font-serif text-xl font-bold flex items-center">
            <Building className="mr-2 h-5 w-5" />
            B&R Admin
          </Link>
        </div>
        <nav className="flex-1 py-6 space-y-2 px-4">
          <Link href="/admin" className="flex items-center px-4 py-3 rounded-md hover:bg-primary-foreground/10 transition-colors">
            <LayoutDashboard className="mr-3 h-5 w-5" />
            Dashboard
          </Link>
          <Link href="/admin/imoveis" className="flex items-center px-4 py-3 rounded-md hover:bg-primary-foreground/10 transition-colors">
            <Home className="mr-3 h-5 w-5" />
            Imóveis
          </Link>
          <Link href="/admin/leads" className="flex items-center px-4 py-3 rounded-md hover:bg-primary-foreground/10 transition-colors">
            <Users className="mr-3 h-5 w-5" />
            Leads
          </Link>
          <Link href="/admin/configuracoes" className="flex items-center px-4 py-3 rounded-md hover:bg-primary-foreground/10 transition-colors">
            <Settings className="mr-3 h-5 w-5" />
            Configurações
          </Link>
        </nav>
        <div className="p-6 border-t border-primary-foreground/10">
          <button className="flex items-center w-full px-4 py-3 rounded-md hover:bg-destructive text-destructive-foreground transition-colors">
            <LogOut className="mr-3 h-5 w-5" />
            Sair
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-16 bg-background border-b flex items-center justify-between px-8">
          <h2 className="font-semibold text-lg text-foreground">Painel Administrativo</h2>
          <div className="flex items-center space-x-4 animate-in fade-in zoom-in duration-500">
            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
              A
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 flex-1 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
