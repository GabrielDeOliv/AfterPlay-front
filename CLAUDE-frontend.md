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
