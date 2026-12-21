import { Linkedin, Workflow, Users, UserPlus, MessageSquareText, Network, Search, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  { icon: Linkedin, title: "LinkedIn profissional", text: "Atualização do perfil para comunicar sua atuação, proposta de valor e diferenciais." },
  { icon: Workflow, title: "Estruturação e implantação de CRM", text: "Organização do funil, etapas de atendimento e rotina de acompanhamento das oportunidades." },
  { icon: Users, title: "Treinamento de vendas", text: "Preparação da equipe para conduzir conversas, contornar objeções e fazer follow-up." },
  { icon: UserPlus, title: "Apoio à contratação comercial", text: "Definição do perfil, responsabilidades e critérios para formar sua equipe de vendas." },
  { icon: MessageSquareText, title: "Scripts personalizados", text: "Roteiros de abordagem, qualificação e negociação adaptados à sua empresa." },
  { icon: Network, title: "Organização dos canais de vendas", text: "Clareza sobre onde prospectar, como atender e como acompanhar cada canal." },
  { icon: Search, title: "Diagnóstico de posicionamento digital", text: "Análise da presença digital e da mensagem que sua empresa transmite ao mercado." },
];

export const CommercialProjects = () => (
  <section className="py-20 md:py-24 bg-secondary" id="projects">
    <div className="container mx-auto px-4 max-w-6xl">
      <div className="md:flex md:items-end md:justify-between gap-10 mb-12">
        <div className="max-w-2xl"><p className="text-primary text-sm font-semibold uppercase tracking-widest mb-4">Projetos pontuais</p><h2 className="text-3xl md:text-5xl font-bold text-primary">Comece pelo que seu<br />negócio precisa agora.</h2></div>
        <p className="mt-6 md:mt-0 text-muted-foreground max-w-sm leading-relaxed">Não é preciso mudar tudo de uma vez. Escolha uma necessidade e construa uma base melhor para vender.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project) => <article key={project.title} className="p-7 rounded-lg border border-border bg-card"><project.icon className="w-7 h-7 text-primary mb-5" /><h3 className="text-lg font-bold mb-3 text-card-foreground">{project.title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{project.text}</p></article>)}
        <div className="rounded-lg bg-primary p-7 text-primary-foreground sm:col-span-2 lg:col-span-2 flex flex-col justify-center items-start"><h3 className="text-2xl font-bold mb-3">Por onde começar?</h3><p className="text-primary-foreground/80 mb-5 max-w-lg">O diagnóstico identifica as prioridades. Escopo, prazo, investimento e responsabilidades são alinhados antes de cada projeto.</p><Button variant="cta" asChild><a href="https://diagnostico.acelero.vc/" target="_blank" rel="noopener noreferrer">Fazer diagnóstico comercial<ArrowUpRight /></a></Button></div>
      </div>
      <p className="text-sm text-muted-foreground mt-6">Licenças de ferramentas, integrações e serviços de terceiros são avaliados conforme a necessidade de cada projeto.</p>
    </div>
  </section>
);
