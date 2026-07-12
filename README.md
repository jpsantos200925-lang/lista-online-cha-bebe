# Lista Online Chá de Bebê

App de seleção de presentes para chá de bebê, sem necessidade de cadastro para convidados. Admin gerencia o catálogo de brindes com quantidades limitadas via Supabase.

## Stack

- **Frontend**: React 18 + Vite + TypeScript
- **Styling**: Tailwind CSS 4
- **Forms**: React Hook Form + Zod
- **Routing**: React Router v6
- **State**: React hooks + realtime Supabase
- **Backend**: Supabase (auth, database, storage, realtime)
- **Testing**: Vitest + Playwright + MSW
- **Quality**: ESLint + Prettier + Husky

## Setup

### 1. Instalar dependências

```bash
npm install
```

### 2. Supabase local

```bash
docker compose up -d
```

### 3. Gerar tipos TypeScript

```bash
npx supabase gen types typescript --local > src/types/supabase.ts
```

### 4. Variáveis de ambiente

Copie `.env.example` para `.env` e configure:

```
VITE_SUPABASE_URL=http://localhost:54321
VITE_SUPABASE_ANON_KEY=eyJ...
```

### 5. Dev server

```bash
npm run dev
```

Acesse `http://localhost:5173`:

- `/` — Catálogo público de presentes
- `/admin/login` — Login admin
- `/admin` — Painel de gerenciamento

## Arquitetura

### Feature-Sliced

```
src/features/
├── auth/          # Login/logout Supabase
├── gifts/         # CRUD presentes + catálogo público
├── selections/    # Fluxo de seleção de convidado
└── guest-identity/# Token localStorage para identificação
```

### Fluxo Convidado

1. Visitante acessa `/`
2. App gera UUID no localStorage (mesmo dispositivo)
3. Catalogo de presentes é exibido (com itens esgotados desabilitados)
4. Clica em um presente → pede nome → chama RPC `select_gift()`
5. RPC decrementa `remaining_quantity` atomicamente, cria registro
6. Convidado vê confirmação (e sempre vê confirmação ao retornar)

### Fluxo Admin

1. Login em `/admin/login` com email/senha
2. Painel em `/admin`: criar/editar/deletar presentes
3. Aba "Ver Seleções" mostra quem escolheu o quê

## Banco de Dados

### Tabelas

**gifts**

- `id`, `user_id` (admin), `name`, `photo_url`, `total_quantity`, `remaining_quantity`, `created_at`
- RLS: público lê, admin gerencia

**guest_selections**

- `id`, `guest_token` (uuid), `guest_name`, `gift_id`, `created_at`
- RLS: guests veem próprias seleções, admin vê todas
- Imutável (sem edição após criação)

### RPC select_gift

Atômica (serializa racing conditions):

```sql
select_gift(p_gift_id uuid, p_guest_token uuid, p_guest_name text)
```

- Valida: guest ainda não selecionou?
- UPDATE: `remaining_quantity = remaining_quantity - 1 WHERE remaining_quantity > 0`
- INSERT: nova seleção
- Retorna: erro se `gift_unavailable` ou `guest_already_selected`

## Scripts

```bash
npm run dev          # Vite dev server
npm run build        # Build produção
npm run preview      # Preview build
npm run lint         # ESLint
npm run lint:fix     # Fix linting
npm run format       # Prettier format
npm run typecheck    # TypeScript check
npm run test         # Vitest
npm run test:watch   # Vitest watch
npm run test:coverage# Coverage
npm run test:e2e     # Playwright e2e
npm run test:e2e:ui  # Playwright UI mode
```

## Testes

### Unit (Vitest)

```bash
npm run test
```

- Schemas (gift, guestSelection)
- Utils (guestToken)
- Services (com MSW mocks)

### E2E (Playwright)

```bash
E2E_EMAIL=admin@example.com E2E_PASSWORD=password npm run test:e2e
```

- Guest selection flow
- Admin gift management

### Teste manual de concorrência

1. Abra 2 abas anônimas (diferentes tokens localStorage)
2. Ambas tentam escolher o último presente simultaneamente
3. Uma sucede, a outra recebe `gift_unavailable`

## Limitações & Trade-offs

- **Guest identifier**: localStorage token (não IP) — permite nova seleção se limpar localStorage
- **RLS guest privacy**: select policy é `using(true)` porque anon sem sessão não prova identidade ao Postgres — isolamento real é client-side (sempre filtra por token)
- **No refund**: seleção é definitiva (por design)
- **Single gift per guest**: enforçado na RPC (não RLS, já que não há identidade)

## Deployment

Pronto para deploy em:

- Vercel (frontend)
- Supabase Cloud (backend)
- Self-hosted Docker (frontend + postgres)

Para produção:

1. Configure variáveis de ambiente (URLs Supabase)
2. Configure autenticação admin (OAuth ou email+senha)
3. Setup domínio customizado
4. HTTPS obrigatório
5. CORS configurado no Supabase

## Referência

Projeto desenvolvido seguindo padrões do [lista-compras](../lista-compras), com:

- Mesmos padrões arquiteturais (feature-sliced)
- Mesmas dependências (React, Vite, Tailwind, etc.)
- Mesmo estilo de migrations Supabase
- RLS e ownership patterns replicados
- Feature auth reutilizado
