import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const faqItems = [
  { question: "Para quem são as soluções da Acelero?", answer: "Para micro e pequenas empresas que precisam organizar processos, pessoas e ferramentas da área comercial. Clínicas médicas e odontológicas continuam sendo uma especialidade da Acelero." },
  { question: "Preciso contratar uma estruturação completa?", answer: "Não. Você pode começar com um projeto pontual, como CRM, treinamento ou scripts de vendas. O diagnóstico ajuda a identificar a prioridade e o escopo adequado." },
  { question: "Qual a diferença entre projetos, estruturação e acompanhamento?", answer: "Projetos resolvem uma necessidade específica. A estruturação conecta a operação com o Método A.C.E.L.E.R.O. O acompanhamento ajuda quem já tem uma base a revisar indicadores e melhorar a execução." },
  { question: "O que é o Método A.C.E.L.E.R.O?", answer: "É uma metodologia de estruturação comercial em 7 etapas: Alinhamento Estratégico, Canais de Aquisição, Estrutura Comercial, Liderança Comercial, Engrenagem de Vendas, Rampagem Comercial e Ousadia para Escalar. O plano é adaptado à realidade da empresa." },
  { question: "A Acelero continua atendendo clínicas?", answer: "Sim. A experiência em mais de 250 clínicas continua sendo a base da nossa especialidade em saúde. A Acelero agora também apresenta soluções para micro e pequenas empresas de outros setores." },
  { question: "Quanto custa e quanto tempo dura um projeto?", answer: "Escopo, prazo, investimento e responsabilidades são definidos na proposta, conforme o diagnóstico e a complexidade da necessidade. A mentoria tem duração de 6 a 12 meses, com sessões semanais." },
  { question: "Preciso ter uma equipe comercial formada?", answer: "Não. Podemos começar pela organização da rotina do dono e dos responsáveis pelo atendimento, pela definição dos papéis ou pelo apoio à contratação de uma equipe comercial." },
  { question: "Como dar o primeiro passo?", answer: "Solicite o diagnóstico comercial gratuito pelo botão do site. A partir da análise da sua operação, alinhamos as prioridades e a forma de atendimento adequada." },
];

export const FAQ = () => (
  <section className="py-20 bg-muted/30" id="faq">
    <div className="container mx-auto px-4 max-w-3xl">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Perguntas frequentes</h2>
      <p className="text-center text-muted-foreground mb-12">Entenda como a Acelero pode ajudar sua empresa.</p>
      <Accordion type="single" collapsible className="space-y-4">{faqItems.map((item, index) => <AccordionItem key={item.question} value={`faq-${index}`} className="bg-card border border-border rounded-lg px-6"><AccordionTrigger className="text-left font-semibold hover:no-underline py-5">{item.question}</AccordionTrigger><AccordionContent className="text-muted-foreground leading-relaxed pb-5">{item.answer}</AccordionContent></AccordionItem>)}</Accordion>
    </div>
  </section>
);
