import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/20 px-4">
      <Card className="w-full max-w-md shadow-lg">
        <div className="bg-primary p-6 text-center">
          <h1 className="font-serif text-2xl font-bold text-primary-foreground">B&R Admin</h1>
        </div>
        <CardContent className="p-8">
          <form className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-2 block">E-mail</label>
              <Input type="email" placeholder="admin@brimobiliaria.com.br" required />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Senha</label>
              <Input type="password" placeholder="••••••••" required />
            </div>
            <Button type="submit" className="w-full h-12 font-bold text-lg">
              Entrar
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
