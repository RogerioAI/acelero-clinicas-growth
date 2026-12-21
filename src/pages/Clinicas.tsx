import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { Testimonials } from "@/components/landing/Testimonials";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/JsonLd";
import { MessageSquare, Workflow, Users, HeartHandshake } from "lucide-react";

const focuses = [
  { icon: MessageSquare, title: "Atendimento e conversão", text: "Scripts, qualificação e apresentação de propostas para conduzir melhor as conversas com pacientes." },
  { icon: Workflow, title: "CRM e processos", text: "Organização do funil, acompanhamento de orçamentos e rotinas de pré-venda, venda e pós-venda." },
  { icon: Users, title: "Equipe preparada", text: "Treinamento dos responsáveis pelo atendimento e apoio à organização da equipe comercial." },
  { icon: HeartHandshake, title: "Relacionamento e pós-venda", text: "Rotinas de follow-up, recuperação de contatos e relacionamento com os pacientes." },
];

const Clinicas = () => (
  <>
    <Helmet>
      <title>Acelero | Estruturação Comercial para Clínicas</title>
      <meta name="description" content="Organize o comercial da sua clínica com o Método A.C.E.L.E.R.O. CRM, treinamento, scripts e acompanhamento. Experiência em mais de 250 clínicas." />
      <link rel="canonical" href="https://acelero.vc/clinicas" />
      <link rel="alternate" hrefLang="pt-BR" href="https://acelero.vc/clinicas" />
      <link rel="alternate" hrefLang="x-default" href="https://acelero.vc/clinicas" />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://acelero.vc/clinicas" />
      <meta property="og:title" content="Acelero | Estruturação Comercial para Clínicas" />
      <meta property="og:description" content="Atendimento, processos e equipe comercial com o Método A.C.E.L.E.R.O. Experiência em mais de 250 clínicas." />
      <meta property="og:image" content="https://acelero.vc/og-image-home.jpg" />
      <meta property="og:locale" content="pt_BR" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Acelero | Estruturação Comercial para Clínicas" />
      <meta name="twitter:description" content="Organize o comercial da sua clínica com CRM, treinamento e scripts personalizados." />
      <meta name="twitter:image" content="https://acelero.vc/og-image-home.jpg" />
    </Helmet>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: "Estruturação comercial para clínicas", description: "Organização de atendimento, processos, equipe e relacionamento com pacientes com o Método A.C.E.L.E.R.O.", provider: { "@id": "https://acelero.vc/#organization" }, areaServed: "Brasil", url: "https://acelero.vc/clinicas" }} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Início", item: "https://acelero.vc/" }, { "@type": "ListItem", position: 2, name: "Clínicas", item: "https://acelero.vc/clinicas" }] }} />
    <Header />
    <main id="main-content" className="pt-20">
      <section className="py-20 md:py-28 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-4 max-w-4xl"><p className="text-cyan-light uppercase tracking-widest text-sm font-semibold mb-5">Nossa especialidade em saúde</p><h1 className="text-3xl md:text-5xl font-bold mb-6">Sua clínica cuida dos pacientes.<br /><span className="text-cyan-light">O comercial também precisa de cuidado.</span></h1><p className="text-lg text-primary-foreground/85 leading-relaxed mb-8">Organize o atendimento, prepare sua equipe e acompanhe cada oportunidade com o Método A.C.E.L.E.R.O. Experiência em mais de 250 clínicas médicas e odontológicas.</p><Button asChild variant="cta"><a href="https://diagnostico.acelero.vc/" target="_blank" rel="noopener noreferrer">Fazer diagnóstico da minha clínica</a></Button></div>
      </section>
      <section className="py-20 bg-secondary"><div className="container mx-auto px-4 max-w-5xl"><h2 className="text-3xl md:text-4xl font-bold text-center mb-10">Estrutura para cada etapa do atendimento</h2><div className="grid md:grid-cols-2 gap-6">{focuses.map((focus) => <article key={focus.title} className="bg-card border border-border rounded-lg p-8"><focus.icon className="text-primary w-7 h-7 mb-5" /><h3 className="text-xl font-bold mb-3">{focus.title}</h3><p className="text-muted-foreground leading-relaxed">{focus.text}</p></article>)}</div><p className="text-center text-muted-foreground mt-8">Projetos pontuais, estruturação e acompanhamento. O escopo é definido a partir do diagnóstico da clínica.</p></div></section>
      <Testimonials />
      <section className="py-16 bg-secondary text-center"><div className="container mx-auto px-4"><h2 className="text-3xl font-bold mb-4">Conhecimento para aplicar na sua clínica</h2><p className="text-muted-foreground mb-8">Explore nossos artigos sobre atendimento, vendas e gestão comercial em saúde.</p><div className="flex flex-col sm:flex-row justify-center gap-4"><Button asChild variant="secondary"><Link to="/blog">Ler os artigos para clínicas</Link></Button><Button asChild variant="cta"><Link to="/mentoria">Conhecer o Método A.C.E.L.E.R.O</Link></Button></div></div></section>
    </main>
    <Footer />
    <WhatsAppFloat />
  </>
);
export default Clinicas;
