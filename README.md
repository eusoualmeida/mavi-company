# MaviCompany

Landing page institucional em React, TypeScript e Vite. O site é compilado para
arquivos estáticos na pasta `dist/`, incluindo a rota `/contato`, e pode ser
publicado em qualquer hospedagem estática que sirva `index.html` de diretórios.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Compilar e visualizar

```bash
npm run build
npm run preview
```

## Conteúdo e contatos

- Conteúdo da página: `src/App.tsx`
- Formulário e gravação no Supabase: `src/components/ContactSection.tsx`
- Cliente Supabase: `src/lib/supabase.ts`
- Identidade visual e layout responsivo: `src/styles.css`
- Metadados e idioma: `index.html`
- Fontes locais: Newsreader para títulos e Inter para textos
- Ícone do site: `public/favicon.ico`
- Arquivos originais de marca: `assets/brand/`

A página usa creme `#F2F1ED` como base, azul-marinho `#0A1254` para contraste,
laranja `#FE5000` em chamadas e verde-lima `#AED760` em pequenos destaques.
O processo é ilustrado por um diagrama vetorial, sem imagens externas.

## Formulário e Supabase

Configure localmente `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` no
arquivo `.env` (veja `.env.example`). Use somente a chave publishable no
frontend; nunca coloque uma chave `service_role` em variáveis `VITE_*`.

O formulário aparece no final da landing page e também em `/contato`. Ele grava
os pedidos na tabela `public.contact_submissions`. A migration
`supabase/migrations/20261215050000_create_contact_submissions.sql` habilita RLS
e permite ao público somente inserir submissões válidas; não há política pública
de leitura, alteração ou exclusão.

Para associar a pasta de migrations ao projeto e aplicá-las no banco remoto:

```bash
npx supabase login
npx supabase link --project-ref <project-ref>
npx supabase db push
```

O `project-ref` é o identificador do projeto Supabase. A aplicação da migration
requer uma sessão autenticada no CLI e a senha do banco. As submissões podem ser
consultadas pelo painel do Supabase ou por um processo administrativo confiável.

## Publicação

Publique o conteúdo de `dist/` em uma hospedagem estática com suporte a diretórios
`index.html` para que `/contato` funcione diretamente. Não é necessário servidor
Node.js em produção.
