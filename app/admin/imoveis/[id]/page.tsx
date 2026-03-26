import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { ArrowLeft, Save, UploadCloud } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default async function EditImovelPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/imoveis">
            <Button variant="outline" size="icon" type="button">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Editar Imóvel ({id.toUpperCase()})</h1>
        </div>
        <Button className="font-bold">
          <Save className="w-4 h-4 mr-2" />
          Atualizar Imóvel
        </Button>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Galeria de Fotos</CardTitle>
            <CardDescription>Faça upload e arraste para ordenar. A primeira imagem será a capa.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-xl p-10 flex flex-col items-center justify-center bg-muted/10 cursor-pointer hover:bg-muted/30 transition-colors mb-6">
              <UploadCloud className="w-10 h-10 text-muted-foreground mb-4" />
              <p className="font-medium">Clique ou arraste imagens aqui para fazer upload</p>
              <p className="text-sm text-muted-foreground">JPG, PNG ou WEBP até 5MB cada.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {[1, 2, 3].map(img => (
                <div key={img} className="relative group rounded-lg overflow-hidden border">
                  <Image src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop" fill className="object-cover" alt="Thumb" />
                  <div className="absolute inset-x-0 bottom-0 bg-black/60 p-2 text-white text-xs flex justify-between">
                    <span>{img === 1 ? 'Capa' : `Foto ${img}`}</span>
                    <button className="text-destructive hover:text-red-400 font-bold">Excluir</button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Similar fields as NovoImovelPage would go here for editing. 
         * To keep concise, we render a placeholder card for Data Fields 
         */}
        <Card>
          <CardHeader>
            <CardTitle>Dados Principais</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                 <label className="text-sm font-medium mb-1 block">Título</label>
                 <Input defaultValue="Apartamento Luxo Goiabeiras" />
              </div>
              <div>
                 <label className="text-sm font-medium mb-1 block">Preço de Venda</label>
                 <Input defaultValue="1200000" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
