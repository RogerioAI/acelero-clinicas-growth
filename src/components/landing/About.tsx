import { ArrowRight, Compass, Layers3, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const solutions = [
  { icon: Compass, number: "01", title: "Projetos comerciais", label: "Resolva uma necessidade específica", description: "Para quem precisa organizar uma parte do comercial antes de dar o próximo passo.", items: ["Escopo focado no seu problema", "Entregas e prazo definidos na proposta", "CRM, scripts, canais ou equipe"] },
  { icon: Layers3, number: "02", title: "Estruturação A.C.E.L.E.R.O", label: "Construa uma operação organizada", description: "Para quem precisa conectar processos, pessoas e ferramentas em um plano de evolução comercial.", items: ["Diagnóstico e prioridades", "Método em 7 etapas", "Mentoria e implantação conforme o escopo"] },
  { icon: TrendingUp, number: "03", title: "Acompanhamento comercial", label: "Evolua a execução do dia a dia", description: "Para quem já tem uma base e precisa de direção para melhorar a rotina e acompanhar o desempenho.", items: ["Análise de indicadores", "Orientação ao gestor e à equipe", "Ajustes contínuos de processos"] },
];

export const About = () => (
  <section id="solutions" className="py-20 md:py-24 bg-primary text-primary-foreground scroll-mt-20">
    <div className="container mx-auto px-4">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-cyan-light text-sm uppercase tracking-widest font-semibold mb-4">Soluções Acelero</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Seu comercial precisa de estrutura.<br /><span className="text-cyan-light">Não de mais improviso.</span></h2>
          <p className="text-lg text-primary-foreground/80 leading-relaxed">Três formas de trabalhar com a Acelero. O diagnóstico ajuda a escolher o caminho adequado ao momento da sua micro ou pequena empresa.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {solutions.map((solution) => (
            <article key={solution.number} className="rounded-lg border border-primary-foreground/15 bg-primary-light/40 p-6 lg:p-8 flex flex-col">
              <div className="flex items-center justify-between mb-7"><solution.icon className="w-8 h-8 text-cyan-light" /><span className="text-primary-foreground/40 text-sm font-medium">{solution.number}</span></div>
              <p className="text-cyan-light text-xs font-semibold uppercase tracking-wide mb-3">{solution.label}</p>
              <h3 className="text-2xl font-bold mb-4">{solution.title}</h3>
              <p className="text-primary-foreground/80 leading-relaxed mb-6">{solution.description}</p>
              <ul className="space-y-3 text-sm text-primary-foreground/90 mt-auto border-t border-primary-foreground/10 pt-6">
                {solution.items.map((item) => <li key={item} className="flex gap-3"><span className="text-cyan-light" aria-hidden="true">✓</span>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-5 items-center justify-center mt-10">
          <Button asChild variant="cta" className="max-w-full whitespace-normal h-auto min-h-12 py-3 text-center"><a href="https://diagnostico.acelero.vc/" target="_blank" rel="noopener noreferrer">Encontrar a solução para minha empresa<ArrowRight /></a></Button>
          <Link to="/mentoria" className="text-primary-foreground/90 underline underline-offset-4 py-3 hover:text-cyan-light">Conhecer o método</Link>
        </div>
      </div>
    </div>
  </section>
);
