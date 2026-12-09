# Confeitaria de Bolos - Site

Site institucional + catálogo interativo para confeiteira, com carrinho de orçamento que envia pedido via WhatsApp e painel administrativo para gestão de produtos.

Baseado no `planejamento.txt`.

## Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (cores pastéis rosa)
- Supabase (PostgreSQL + Auth + Storage)
- lucide-react (ícones)
- React Hook Form + Zod (formulários)

## Como rodar localmente

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar variáveis de ambiente
Copie `.env.example` para `.env.local` e preencha com as chaves do seu projeto Supabase:
```bash
cp .env.example .env.local
```

### 3. Configurar o banco de dados
Execute o arquivo `supabase-schema.sql` no SQL Editor do seu projeto Supabase.

### 4. Rodar em desenvolvimento
```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Estrutura de pastas (planejada)

```
app/
  layout.tsx        # Layout raiz com fontes e providers
  page.tsx          # Home (hero, sobre, depoimentos)
  catalogo/         # Catálogo com filtros por categoria
  produto/[id]/     # Detalhe do produto + personalização
  carrinho/         # Carrinho lateral (slide-over)
  finalizacao/      # Formulário de finalização + envio WhatsApp
  admin/
    login/          # Login do admin
    dashboard/      # Dashboard admin
    produtos/       # CRUD produtos
    categorias/     # CRUD categorias
    configuracoes/  # Configurações globais
components/
  ui/               # Button, Card, Input, Modal, Toast, SlideOver
  catalogo/         # ProductCard, CategoryFilter
  carrinho/         # CartDrawer, CartItem
lib/
  supabase.ts       # Client Supabase
  utils.ts          # cn(), formatPrice, etc.
```

## Deploy
Recomendado: Vercel (conecte o repositório GitHub).

## Custos
- Vercel Hobby: grátis
- Supabase Free: 500MB DB, 1GB Storage, 2M req/mês
- Domínio .com.br: ~R$ 40/ano
- WhatsApp link wa.me: grátis