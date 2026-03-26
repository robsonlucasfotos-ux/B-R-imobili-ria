export default function PoliticaPage() {
  return (
    <div className="min-h-screen py-16">
      <div className="container px-4 mx-auto max-w-3xl">
        <h1 className="text-4xl font-serif font-bold text-primary mb-8">Política de Privacidade</h1>
        
        <div className="prose prose-sm md:prose-base mx-auto text-muted-foreground">
          <p>Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>
          <p>A B&R Brito Junior Imobiliária tem como compromisso o respeito pela sua privacidade e a garantia do sigilo de todas as informações que você nos fornece.</p>
          
          <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">1. Coleta de Informações</h2>
          <p>Coletamos informações pessoais como nome, e-mail, telefone e preferências imobiliárias apenas quando você nos fornece voluntariamente através de nossos formulários de contato, agendamento de visitas ou cadastro de imóveis.</p>
          
          <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">2. Uso das Informações</h2>
          <p>As informações coletadas são utilizadas exclusivamente para:</p>
          <ul>
            <li>Responder às suas solicitações ou dúvidas;</li>
            <li>Melhorar nosso atendimento e serviços;</li>
            <li>Enviar informações sobre imóveis que possam ser do seu interesse;</li>
            <li>Processar o cadastro do seu imóvel para venda ou locação.</li>
          </ul>

          <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">3. Compartilhamento de Dados</h2>
          <p>Suas informações pessoais não serão vendidas, alugadas ou compartilhadas com terceiros, exceto quando necessário para cumprir exigências legais, processos judiciais, ou com nossos parceiros estritamente para a prestação dos serviços contratados (ex: análise de crédito).</p>

          <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">4. Segurança</h2>
          <p>Adotamos medidas de segurança padrão da indústria para proteger suas informações pessoais. Nossos bancos de dados são seguros e o acesso é restrito apenas a funcionários autorizados.</p>

          <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">5. Seus Direitos (LGPD)</h2>
          <p>Você tem o direito de solicitar o acesso, a correção ou a exclusão de seus dados pessoais em nosso sistema a qualquer momento, entrando em contato através do nosso e-mail: contato@brimobiliaria.com.br.</p>
        </div>
      </div>
    </div>
  )
}
