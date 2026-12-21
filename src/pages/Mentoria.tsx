import { Helmet } from "react-helmet-async";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Button } from "@/components/ui/button";
import { FAQ, faqItems } from "@/components/landing/FAQ";
import { Target, Users, Wrench, Crown, Cog, Rocket, Flame } from "lucide-react";

const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Mentoria A.C.E.L.E.R.O",
  "description": "Programa de estruturação comercial para micro e pequenas empresas em 7 fases: Alinhamento Estratégico, Canais de Aquisição, Estrutura Comercial, Liderança Comercial, Engrenagem de Vendas, Rampagem Comercial e Ousadia para Escalar.",
  "provider": { "@id": "https://acelero.vc/#organization" },
  "educationalLevel": "Professional",
  "audience": {
    "@type": "Audience",
    "audienceType": "Gestores e proprietários de micro e pequenas empresas"
  },
  "hasCourseInstance": {
    "@type": "CourseInstance",
    "courseMode": "online",
    "duration": "P6M",
    "courseSchedule": {
      "@type": "Schedule",
      "repeatFrequency": "P1W"
    }
  }
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://acelero.vc" },
    { "@type": "ListItem", "position": 2, "name": "Mentoria", "item": "https://acelero.vc/mentoria" }
  ]
};

const phases = [
  { letter: "A", title: "Alinhamento Estratégico", icon: Target, description: "Mapeamos a operação, os gargalos e os objetivos da empresa. O diagnóstico conecta a realidade atual a um plano de prioridades.", deliverables: "Indicadores comerciais, diagnóstico do funil e plano de ação com metas." },
  { letter: "C", title: "Canais de Aquisição", icon: Users, description: "Organizamos os canais adequados ao seu público, à sua oferta e à sua capacidade de atendimento. O objetivo é criar uma rotina de geração de oportunidades.", deliverables: "Mapa de canais, critérios de qualificação e rotina de prospecção e atendimento." },
  { letter: "E", title: "Estrutura Comercial", icon: Wrench, description: "Definimos papéis, etapas do funil e rotinas de pré-venda, venda e pós-venda. O CRM ajuda a dar visibilidade à operação.", deliverables: "Desenho do funil, responsabilidades, processos e plano de implantação do CRM." },
  { letter: "L", title: "Liderança Comercial", icon: Crown, description: "Preparamos o gestor para acompanhar pessoas e resultados. Reuniões, indicadores e feedback passam a fazer parte da rotina.", deliverables: "Rituais de gestão, rotina de análise de indicadores e critérios de acompanhamento da equipe." },
  { letter: "E", title: "Engrenagem de Vendas", icon: Cog, description: "Conectamos ferramentas, scripts e treinamento para melhorar a execução. As abordagens são adaptadas ao seu produto ou serviço.", deliverables: "Scripts de vendas, qualificação, negociação e follow-up, com orientação à equipe." },
  { letter: "R", title: "Rampagem Comercial", icon: Rocket, description: "Acompanhamos a aplicação do plano para identificar o que funciona e corrigir os gargalos. A equipe consolida sua rotina com dados.", deliverables: "Revisão de indicadores, ajustes de processos e plano de evolução da equipe." },
  { letter: "O", title: "Ousadia para Escalar", icon: Flame, description: "Com a base organizada, avaliamos o próximo ciclo de crescimento. A expansão respeita a capacidade e as prioridades do negócio.", deliverables: "Plano do próximo ciclo, documentação dos processos e prioridades de crescimento." },
];

const Mentoria = () => {
  return (
    <>
      <Helmet>
        <title>Método A.C.E.L.E.R.O | Estruturação Comercial</title>
        <meta name="description" content="Conheça as 7 etapas do Método A.C.E.L.E.R.O para organizar processos, pessoas e ferramentas do comercial da sua micro ou pequena empresa." />
        <link rel="canonical" href="https://acelero.vc/mentoria" />
        <link rel="alternate" hrefLang="pt-BR" href="https://acelero.vc/mentoria" />
        <link rel="alternate" hrefLang="x-default" href="https://acelero.vc/mentoria" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://acelero.vc/mentoria" />
        <meta property="og:title" content="Método A.C.E.L.E.R.O | Estruturação Comercial" />
        <meta property="og:description" content="7 etapas para organizar processos, pessoas e ferramentas do comercial da sua empresa." />
        <meta property="og:image" content="https://acelero.vc/og-image-home.jpg" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content="Acelero" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Método A.C.E.L.E.R.O | Estruturação Comercial" />
        <meta name="twitter:description" content="Estruturação comercial para micro e pequenas empresas com o Método A.C.E.L.E.R.O." />
        <meta name="twitter:image" content="https://acelero.vc/og-image-home.jpg" />
      </Helmet>
      <JsonLd data={courseSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqItems.map((item) => ({ "@type": "Question", "name": item.question, "acceptedAnswer": { "@type": "Answer", "text": item.answer } })) }} />

      <div className="min-h-screen">
        <Header />
        <main id="main-content" className="pt-20">
          {/* Hero */}
          <section className="py-20 bg-gradient-to-b from-primary to-primary/95">
            <div className="container mx-auto px-4 text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
                Método <span className="text-cyan">A.C.E.L.E.R.O</span>
              </h1>
              <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto mb-4">
                Um caminho em 7 etapas para organizar o comercial da sua empresa. A mentoria conecta diagnóstico, processos, equipe e ferramentas.
              </p>
              <p className="text-primary-foreground/70">Mentoria: 6 a 12 meses · Sessões semanais · Online</p>
            </div>
          </section>

          {/* Phases */}
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-16">As 7 Fases da Transformação</h2>
                <div className="space-y-12">
                  {phases.map((phase, index) => (
                    <div key={index} className="flex gap-6 md:gap-8">
                      <div className="flex flex-col items-center flex-shrink-0">
                        <div className="w-14 h-14 rounded-full bg-cyan flex items-center justify-center">
                          <span className="text-2xl font-bold text-cyan-foreground">{phase.letter}</span>
                        </div>
                        {index < phases.length - 1 && (
                          <div className="w-0.5 flex-1 bg-border mt-4" />
                        )}
                      </div>
                      <div className="pb-8">
                        <div className="flex items-center gap-3 mb-3">
                          <phase.icon className="w-5 h-5 text-cyan" />
                          <h3 className="text-xl font-bold">{phase.title}</h3>
                        </div>
                        <p className="text-muted-foreground leading-relaxed mb-4">{phase.description}</p>
                        <div className="bg-muted/50 p-4 rounded-lg">
                          <p className="text-sm font-semibold mb-1">Focos do plano, conforme o escopo:</p>
                          <p className="text-sm text-muted-foreground">{phase.deliverables}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <FAQ />
          {/* CTA */}
          <section className="py-16 bg-gradient-to-br from-primary to-primary/95">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl font-bold text-primary-foreground mb-4">Pronto para acelerar?</h2>
              <p className="text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
                Agende um diagnóstico comercial gratuito e descubra em qual fase sua empresa está hoje.
              </p>
              <Button asChild variant="cta"><a href="https://diagnostico.acelero.vc/" target="_blank" rel="noopener noreferrer">Fazer diagnóstico comercial</a></Button>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Mentoria;
