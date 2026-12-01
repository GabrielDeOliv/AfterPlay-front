# AfterPlay — Contexto Geral (raiz do repositório)

# AfterPlay — Front-end (`frontend/`)

Complementa o `CLAUDE.md` da raiz, que continua valendo (regras de trabalho, negócio e segurança). Responda em português do Brasil.

## Tecnologias

React, TypeScript, Vite, Tailwind CSS, React Router, Lucide React e Capacitor (Android). A mesma base de código serve web e Android.

## Estrutura

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/ (common, layout, ui)
│   ├── pages/
│   ├── hooks/
│   ├── contexts/
│   ├── services/
│   ├── routes/
│   ├── store/
│   ├── types/
│   ├── utils/
│   └── styles/
├── capacitor.config.ts
├── package.json
└── vite.config.ts
```

Separe interface e componentes, serviços e chamadas de API, estado, autenticação, configuração e tipagens. Evite componentes gigantes e arquivos com várias responsabilidades.

## Como o front fala com os dados

- **Supabase direto** (somente com a chave anon): autenticação e operações protegidas por RLS, como avaliações, reviews e biblioteca do próprio usuário.
- **Express**: catálogo e dados do IGDB (`/games/trending`, `/games/search`, `/games/:id`) e exclusão de conta. O front **nunca chama o IGDB diretamente**.
- Nunca usar a Service Role nem qualquer secret no front. Só variáveis públicas (`VITE_*`) para URL do Supabase, chave anon e URL da API.
- Validações no front são apenas conveniência; a regra de verdade está no banco e no backend.
- Camada de `services/` isola as chamadas (Supabase e Express); componentes não chamam APIs diretamente.

## Capacitor / Android

- Não guardar a sessão só em `localStorage`; usar armazenamento seguro no Android.
- Login social exige deep links configurados.
- Evitar APIs exclusivas do navegador sem fallback; testar web e Android.

## Decisões de interface

**Fluxo de avaliação.** Na janela do jogo existe um único botão **"Avaliar jogo"** (vira **"Editar avaliação"** se o usuário já avaliou). Ao clicar, aparecem juntos o seletor de estrelas e o campo de review escrita.
- Estrelas obrigatórias; texto opcional (premissa a confirmar).
- Um único botão de envio ("Registrar avaliação"); o formulário abre preenchido quando já há avaliação.
- A exclusão da review fica dentro do mesmo fluxo.
- Respeita a regra de uma avaliação principal por jogo.

**Notas.** O detalhe do jogo mostra duas notas lado a lado, também no celular:
- **Nota AfterPlay** (principal): média das avaliações dos usuários do AfterPlay. Sem avaliações, mostrar "—" e "Sem avaliações ainda".
- **Nota IGDB**: ao lado, um pouco menor e mais discreta, rotulada como "Nota IGDB". Exibida na escala original do IGDB (0 a 100, ex.: "IGDB 84"), para não ser confundida com as estrelas do AfterPlay.

**Conteúdo do IGDB.** Exibir a atribuição ao IGDB onde exigido. A sinopse vem provavelmente em inglês (tradução é decisão pendente). Capas pelo CDN do IGDB, montadas a partir do `image_id`.

## Estado atual: protótipo no Lovable

- Projeto Lovable `af5e488a-539c-45c9-9472-c8475c8bd9f6`, só de interface: catálogo editorial com 12 jogos de exemplo, destaque, busca, diário e perfil. Os jogos são apenas exemplos; o catálogo real virá do IGDB.
- Avaliações ficam só em memória da sessão; não há contas, banco, Supabase, IGDB nem Capacitor.
- Usa TanStack Router/Start e shadcn/ui, divergindo da stack obrigatória (React Router, Vite). **Decisão pendente:** manter como protótipo ou migrar para a stack das diretrizes.
- O modal do jogo (`src/components/game-details.tsx`) ainda tem dois botões ("Avaliar jogo" e "Escrever review"). As mudanças de fluxo e de notas descritas acima **ainda não foram aplicadas**.

## Padrões e testes

- Componentes pequenos e reutilizáveis; hooks para lógica de estado e dados.
- Tratamento padronizado de erros e estados de carregamento/vazio.
- Testar fluxos de autenticação, o fluxo de avaliação e os estados sem dados.
- Acessibilidade básica: `aria-label` nas estrelas e navegação por teclado no modal.


Plataforma de descoberta, avaliação e catalogação de videogames, inspirada no Letterboxd. Este arquivo vale para o projeto inteiro. Detalhes específicos ficam em `frontend/CLAUDE.md` e `backend/CLAUDE.md`. Responda sempre em português do Brasil.

## Como trabalhar

1. Antes de modificar arquivos, analise a estrutura existente.
2. Não recrie arquivos ou componentes sem necessidade.
3. Não altere tecnologias ou arquitetura sem autorização do responsável.
4. Não implemente funcionalidades fora do escopo solicitado.
5. Explique brevemente decisões arquiteturais importantes.
6. Priorize soluções simples, seguras e escaláveis.
7. Não invente funcionalidades ou regras de negócio. Se algo estiver ambíguo, pergunte antes de implementar.
8. Nunca remova funcionalidades existentes sem autorização.
9. Ao finalizar uma tarefa, informe arquivos criados, modificados e testes realizados.
10. Não crie todos os arquivos de uma vez: proponha a arquitetura para revisão e implemente por etapas.

## Stack

- **Front-end:** React, TypeScript, Vite, Tailwind CSS, React Router, Lucide React, Capacitor (Android).
- **Back-end:** Node.js, Express, TypeScript.
- **Dados e auth:** Supabase (Auth, PostgreSQL, RLS). Por enquanto, PostgreSQL local (gerenciado pelo HeidiSQL) até o projeto Supabase ser criado.
- **Ferramentas:** Git/GitHub, VS Code, ESLint, Prettier.

Uma única base de código atende web e Android.

## Divisão de responsabilidades

- **Supabase:** autenticação, banco, RLS, constraints e triggers.
- **Express:** regras que exigem processamento próprio e endpoints específicos (integração IGDB, exclusão de conta, cache, rate limiting de operações sensíveis).
- **React:** interface compartilhada entre web e Android.

Cuidados:
- O Express valida o JWT do Supabase e usa um cliente com o token do usuário, para a RLS continuar valendo. A Service Role só existe no backend, em poucas operações.
- Chamadas diretas do front ao Supabase não passam pelo rate limiting do Express.
- Supabase Edge Functions poderiam substituir o Express, mas o Express é obrigatório: não propor a troca sem decisão explícita.

## Regras de negócio

Usuários podem: criar conta e autenticar; consultar o catálogo; ver informações e sinopses; avaliar com estrelas; escrever, editar e excluir suas reviews; ter biblioteca pessoal (desejado, em andamento, finalizado); ver avaliações e reviews de outros; criar e personalizar perfil.

Regras obrigatórias:
1. Uma avaliação principal por usuário por jogo.
2. O usuário atualiza sua própria avaliação e review.
3. Só o autor edita ou exclui sua review.
4. A nota geral do jogo vem das avaliações válidas dos usuários do AfterPlay.
5. Sem jogo duplicado na mesma biblioteca.
6. Dados privados não são acessíveis publicamente.
7. Operações autenticadas validam identidade e permissões.
8. A exclusão de conta considera dados relacionados e regras de retenção.

Sempre que possível, a regra mora no banco, e não só na validação visual:

| Regra | Onde fica |
|---|---|
| 1 | `UNIQUE (user_id, game_id)` |
| 3 | Política RLS (`auth.uid() = user_id`) |
| 5 | `UNIQUE (user_id, game_id)` na biblioteca |
| 6 | RLS + views só com colunas públicas |
| 4 | View, view materializada ou trigger |

## Segurança (prioridade absoluta)

- Nunca armazenar senhas em texto puro; usar autenticação segura.
- Nunca expor chaves privadas, secrets ou credenciais no frontend. Nunca usar a Service Role do Supabase no frontend.
- Configurações sensíveis em variáveis de ambiente; nunca versionar `.env`.
- Validar e sanitizar dados também no backend; não confiar no cliente.
- Autorização em todas as operações protegidas; princípio do menor privilégio.
- RLS em toda tabela com dados de usuários.
- Rate limiting nas rotas sensíveis.
- Evitar SQL Injection, XSS, CSRF e similares, conforme a arquitetura.
- Não retornar dados sensíveis nas respostas da API.
- HTTPS em produção.
- Antes de implementar algo com dados sensíveis, avaliar os riscos.

## Banco de dados (`database/`)

- `migrations/`, `policies/` e `seeds/` em `database/` (repositório do back), em SQL puro compatível com o Supabase.
- Tabela `games` guarda os metadados do IGDB de um jogo quando alguém abre os detalhes dele (sob demanda), com `UNIQUE (external_source, external_id)`. Avaliações, reviews e biblioteca apontam para ela. Não espelhar o catálogo inteiro.
- Toda tabela com dados de usuários tem políticas RLS.

## Estrutura do repositório

```text
afterplay/
├── frontend/   (ver frontend/CLAUDE.md)
├── backend/    (ver backend/CLAUDE.md)
├── database/   (migrations, policies, seeds)
├── docs/
├── .gitignore
└── README.md
```

A estrutura pode evoluir, mantendo a separação de responsabilidades.

## Padrões gerais

- TypeScript com tipagem rigorosa; evitar `any`.
- SOLID quando aplicável; sem duplicação, código morto ou comentários desnecessários.
- Nomes claros; tratamento padronizado de erros.
- Uma funcionalidade só está concluída depois de validada.

## Pendências em aberto

- Confirmar que o texto da review é opcional.
- Exclusão de conta: o que apagar, anonimizar ou reter (por exemplo, reviews).
- Definição de "avaliação válida" no cálculo da nota geral.
- Escala de estrelas: 1 a 5 inteiras ou com meia estrela.
- Sinopse em inglês (IGDB): traduzir ou aceitar o idioma original.
- Uso comercial: revisar os termos do IGDB/Twitch antes de monetizar.
- Migrar ou não o protótipo do Lovable para a stack obrigatória.

## Próximo passo combinado

Propor a arquitetura inicial (modelo de dados, políticas RLS, endpoints do Express e integração com o IGDB) para revisão, sem criar os arquivos do projeto antes da aprovação.
