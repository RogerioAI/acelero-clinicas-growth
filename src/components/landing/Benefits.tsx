import { TrendingUp, Users, Target, Workflow, Award } from "lucide-react";

export const Benefits = () => {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Mais clareza para crescer",
      description: "Metas e indicadores para decidir com dados, não com achismos",
    },
    {
      icon: Users,
      title: "Equipe treinada e vendendo com confiança",
      description: "Time comercial preparado para conduzir conversas, propostas e negociações",
    },
    {
      icon: Target,
      title: "Funil de vendas funcionando",
      description: "Da captação ao fechamento, cada etapa otimizada para conversão",
    },
    {
      icon: Award,
      title: "Acompanhamento de um mentor com experiência real",
      description: "Mais de 15 anos de vivência em vendas e gestão comercial para clínicas",
    },
  ];

  return (
    <section className="py-20 text-primary bg-secondary" >
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
              O que sua empresa <span className="text-cyan-dark">ganha</span> com isso?
            </h2>
            <p className="text-xl text-muted-foreground">
              Uma operação organizada para aproveitar melhor cada oportunidade
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div 
                  key={index}
                  className="bg-primary rounded-2xl p-8 border border-cyan/20 hover:border-cyan/40 transition-all duration-300 hover:shadow-lift"
                  
                >
                  <div className="w-14 h-14 rounded-xl bg-cyan/20 flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-cyan" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-primary-foreground">{benefit.title}</h3>
                  <p className="text-primary-foreground/80 leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
