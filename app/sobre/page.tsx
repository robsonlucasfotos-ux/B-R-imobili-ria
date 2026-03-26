import Image from 'next/image'

export default function SobrePage() {
  return (
    <div className="min-h-screen py-16">
      <div className="container px-4 mx-auto max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8 text-center">Sobre a B&R Imobiliária</h1>
        
        <div className="prose prose-lg mx-auto text-muted-foreground">
          <p className="lead text-xl text-foreground mb-6 font-medium">
            Com mais de uma década de experiência no mercado imobiliário do Mato Grosso, nós somos referência em atendimento premium e segurança jurídica.
          </p>

          <div className="relative w-full h-80 mb-10 rounded-xl overflow-hidden shadow-md">
            <Image 
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop" 
              alt="Nossa Equipe" 
              fill
              className="object-cover"
            />
          </div>

          <h2 className="text-2xl font-serif font-bold text-primary mt-12 mb-4">Nossa Missão</h2>
          <p>
            Proporcionar experiências imobiliárias excepcionais, conectando pessoas aos melhores imóveis através de um serviço ético, transparente e focado na satisfação total dos nossos clientes.
          </p>

          <div className="grid md:grid-cols-2 gap-8 my-12">
            <div className="bg-muted p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-primary mb-2">+1000</div>
              <div className="text-sm uppercase tracking-wider font-semibold">Famílias Satisfeitas</div>
            </div>
            <div className="bg-muted p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-primary mb-2">+15</div>
              <div className="text-sm uppercase tracking-wider font-semibold">Anos de Experiência</div>
            </div>
          </div>

          <h2 className="text-2xl font-serif font-bold text-primary mt-12 mb-4">Por que a B&R?</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Atendimento Especializado:</strong> Corretores rigorosamente treinados.</li>
            <li><strong>Portfólio Exclusivo:</strong> Imóveis que você não encontra em outras carteiras.</li>
            <li><strong>Segurança Jurídica:</strong> Departamento legal dedicado para garantir segurança nas transações.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
