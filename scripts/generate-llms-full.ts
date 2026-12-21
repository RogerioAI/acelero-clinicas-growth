// Generates public/llms-full.txt with full post bodies for LLM crawlers.
import { writeFileSync } from "fs";
import { resolve } from "path";
import { blogPosts } from "../src/data/blogPosts";

const BASE_URL = "https://acelero.vc";

const header = `# Acelero — Conteúdo completo para LLMs

> Estruturação comercial para micro e pequenas empresas. Projetos, mentoria e acompanhamento com o Método A.C.E.L.E.R.O. Clínicas continuam sendo uma especialidade.

Fundador: Lucas Rocha — +15 anos em vendas, +250 clínicas atendidas.
Site: ${BASE_URL}
Diagnóstico gratuito: https://diagnostico.acelero.vc/

## Páginas principais

- Home (${BASE_URL}/): Estruturação comercial para micro e pequenas empresas, projetos pontuais, método e depoimentos de clínicas.
- Sobre (${BASE_URL}/sobre): Trajetória de Lucas Rocha, fundador da Acelero.
- Mentoria (${BASE_URL}/mentoria): Método A.C.E.L.E.R.O em 7 fases. Mentoria de 6 a 12 meses, com sessões semanais.
- Clínicas (${BASE_URL}/clinicas): Especialidade em clínicas médicas e odontológicas, com experiência em mais de 250 clínicas.
- Blog (${BASE_URL}/blog): Artigos sobre vendas, marketing e processos para clínicas.

## Soluções comerciais

- Projetos comerciais: LinkedIn, estruturação e implantação de CRM, treinamento de vendas, apoio à contratação, scripts personalizados, organização dos canais de vendas e diagnóstico de posicionamento digital.
- Estruturação A.C.E.L.E.R.O: diagnóstico e organização de processos, pessoas e ferramentas em 7 etapas.
- Acompanhamento comercial: análise de indicadores, orientação ao gestor e ajustes da execução.
- Escopo, prazo, investimento e responsabilidades são definidos na proposta. Licenças, integrações e serviços de terceiros são avaliados conforme cada projeto.

## Método A.C.E.L.E.R.O — 7 fases

1. Alinhamento Estratégico — diagnóstico, metas e plano.
2. Canais de Aquisição — geração de leads qualificados.
3. Estrutura Comercial — papéis, processos, CRM.
4. Liderança Comercial — gestão de pessoas e indicadores.
5. Engrenagem de Vendas — scripts, SPIN Selling, follow-up.
6. Rampagem Comercial — ramp-up de novos vendedores.
7. Ousadia para Escalar — expansão sustentável.

---

# Artigos do blog

`;

const articles = blogPosts.map((p) => `## ${p.title}

URL: ${BASE_URL}/blog/${p.slug}
Categoria: ${p.category}
Data: ${p.date}
Tempo de leitura: ${p.readTime}

${p.metaDescription || p.excerpt || ""}

${p.content?.trim() || ""}

---
`).join("\n");

writeFileSync(resolve("public/llms-full.txt"), header + articles);
console.log(`llms-full.txt written (${blogPosts.length} articles)`);
