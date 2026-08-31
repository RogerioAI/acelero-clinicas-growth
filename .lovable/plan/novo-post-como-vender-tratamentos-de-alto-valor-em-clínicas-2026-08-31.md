# Novo post: Como vender tratamentos de alto valor em clínicas

Publicar o 13º artigo do blog seguindo exatamente o padrão dos posts existentes, com as duas imagens enviadas embutidas no conteúdo e capa nova gerada no padrão visual do grid.

## Conteúdo

- Título: "Como Vender Tratamentos de Alto Valor em Clínicas: o Problema Não É o Preço"
- Slug: `como-vender-tratamentos-de-alto-valor`
- Categoria: Vendas e Processos
- Data: 14 Set 2026 (mais recente, aparece primeiro na listagem)
- Estrutura: resumo executivo, sumário, seções do .md (o que é alto valor, as 4 razões da recusa, erro antes do orçamento, qualificação, estrutura da proposta, financiamento, follow-up, erros comuns), CTA final único "Fazer diagnóstico gratuito" apontando para diagnostico.acelero.vc, bloco sobre o autor (renderizado pelo template do post)
- Ajustes de texto: sem travessões longos, frases curtas, links internos apontando para páginas que existem no site (`/mentoria` em vez de `/metodo`; remover o link para `/blog/crc-bant-qualificar-leads`, que não existe, mantendo o texto)
- FAQ: as 5 perguntas frequentes do .md viram o array `faq` (accordion visual + FAQPage JSON-LD)

## Imagens

- Capa nova gerada no mesmo padrão fotográfico/cyan claro das capas atuais (`src/assets/blog/vender-alto-valor.jpg`)
- Imagem 1 enviada ("4 significados") inserida na seção "Por que o paciente fala não tenho condições"
- Imagem 2 enviada ("proposta de alto valor em 4 etapas") inserida na seção "Como estruturar a proposta"
- Ambas com `alt` descritivo, legenda e `loading="lazy"`

## SEO / GEO / AEO / AIO

Herdado automaticamente pela infraestrutura existente ao adicionar o post:
- Article + BreadcrumbList + FAQPage JSON-LD via `BlogPost.tsx`
- Helmet com title (<60 chars), meta description (<160), canonical, hreflang, OG e Twitter
- `sitemap.xml`, `rss.xml` e `llms-full.txt` regenerados pelo script `gen:seo`
- Entrada nova adicionada manualmente em `public/llms.txt` (arquivo curado)

## Arquivos alterados

- `src/data/blogPosts.ts` (novo post no topo + 3 imports de imagem)
- `src/assets/blog/vender-alto-valor.jpg` (capa gerada)
- `src/assets/blog/alto-valor-4-significados.png` e `src/assets/blog/alto-valor-proposta-4-etapas.png` (imagens enviadas)
- `public/llms.txt`, `public/sitemap.xml`, `public/rss.xml`, `public/llms-full.txt` (regenerados)
