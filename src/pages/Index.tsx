import { Helmet } from "react-helmet-async";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Problem } from "@/components/landing/Problem";
import { About } from "@/components/landing/About";
import { Method } from "@/components/landing/Method";
import { Benefits } from "@/components/landing/Benefits";
import { Testimonials } from "@/components/landing/Testimonials";
import { Mentors } from "@/components/landing/Mentors";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";
import { FAQ, faqItems } from "@/components/landing/FAQ";
import { CommercialProjects } from "@/components/landing/CommercialProjects";
import { Link } from "react-router-dom";
import { JsonLd } from "@/components/JsonLd";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://acelero.vc/#organization",
  "name": "Acelero",
  "alternateName": "Acelero.vc",
  "url": "https://acelero.vc",
  "logo": "https://acelero.vc/logo.png",
  "description": "Estruturação comercial para micro e pequenas empresas. Projetos, mentoria e acompanhamento com o Método A.C.E.L.E.R.O.",
  "foundingDate": "2025",
  "founder": {
    "@type": "Person",
    "name": "Lucas Rocha",
    "jobTitle": "Consultor Comercial e Mentor de Vendas",
    "url": "https://acelero.vc/sobre",
    "sameAs": [
      "https://www.instagram.com/acelero.vc/",
      "https://www.linkedin.com/in/lucasgrocha"
    ]
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Curitiba",
    "addressRegion": "PR",
    "addressCountry": "BR"
  },
  "areaServed": {
    "@type": "Country",
    "name": "Brasil"
  },
  "knowsAbout": ["Estruturação comercial", "CRM", "Treinamento de vendas", "Scripts de vendas", "Canais de aquisição", "Gestão comercial de clínicas"],
  "hasOfferCatalog": {
    "@type": "OfferCatalog", "name": "Soluções Acelero",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Projetos comerciais", "description": "Projetos de CRM, LinkedIn, treinamento, apoio à contratação, scripts, canais de vendas e diagnóstico de posicionamento digital." } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Estruturação A.C.E.L.E.R.O", "description": "Organização de processos, pessoas e ferramentas com diagnóstico e método em 7 etapas." } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Acompanhamento comercial", "description": "Análise de indicadores, orientação ao gestor e ajustes de processos comerciais." } }
    ]
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "falecom@acelero.vc",
    "contactType": "sales"
  }
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Acelero",
  "url": "https://acelero.vc",
  "description": "Estruturação comercial para micro e pequenas empresas",
  "publisher": { "@id": "https://acelero.vc/#organization" }
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://acelero.vc" }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqItems.map((item) => ({
    "@type": "Question", "name": item.question,
    "acceptedAnswer": { "@type": "Answer", "text": item.answer }
  }))
};

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Acelero | Estruturação Comercial para Pequenas Empresas</title>
        <meta name="description" content="Estruture o comercial da sua micro ou pequena empresa. CRM, treinamento, scripts, projetos e acompanhamento com o Método A.C.E.L.E.R.O." />
        <link rel="canonical" href="https://acelero.vc/" />
        <link rel="alternate" hrefLang="pt-BR" href="https://acelero.vc/" />
        <link rel="alternate" hrefLang="x-default" href="https://acelero.vc/" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://acelero.vc/" />
        <meta property="og:title" content="Acelero | Estruturação Comercial para Pequenas Empresas" />
        <meta property="og:description" content="Processos, pessoas e ferramentas para vender melhor. Conheça os projetos e a estruturação comercial A.C.E.L.E.R.O." />
        <meta property="og:image" content="https://acelero.vc/og-image-home.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content="Acelero" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Acelero | Estruturação Comercial para Pequenas Empresas" />
        <meta name="twitter:description" content="Estruturação comercial, CRM, treinamento e scripts para micro e pequenas empresas." />
        <meta name="twitter:image" content="https://acelero.vc/og-image-home.jpg" />
      </Helmet>
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
    <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded">Pular para conteúdo</a>
    <div className="min-h-screen">
      <Header />
      <main id="main-content">
        <div id="hero">
          <Hero />
        </div>
        <Problem />
        <About />
        <CommercialProjects />
        <div id="method" className="scroll-mt-20">
          <Method />
        </div>
        <div id="benefits">
          <Benefits />
        </div>
        <section className="bg-primary-light text-primary-foreground py-12">
          <div className="container mx-auto px-4 max-w-5xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div><p className="text-cyan-light text-sm font-semibold mb-3">Nossa especialidade em saúde continua</p><h2 className="text-2xl md:text-3xl font-bold mb-3">Sua empresa é uma clínica?</h2><p className="text-primary-foreground/80 max-w-2xl">Atendimento, conversão de orçamentos e relacionamento com pacientes. Conhecemos os desafios comerciais do seu setor.</p></div>
            <Link to="/clinicas" className="border border-primary-foreground/30 rounded-lg px-6 py-4 text-sm font-semibold shrink-0 hover:bg-primary-foreground/10">Soluções para clínicas</Link>
          </div>
        </section>
        <div id="testimonials">
          <Testimonials />
        </div>
        <div id="mentors">
          <Mentors />
        </div>
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
    </>
  );
};

export default Index;
