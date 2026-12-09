# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 14+ (App Router) + TypeScript + Tailwind CSS, Supabase (PostgreSQL + Auth + Storage), deployed on Vercel.

## Users

Clientes finais (B2C) que buscam bolos personalizados, doces para festas e encomendas sazonais. Situação: planejando uma celebração e precisam encomendar um bolo ou doces com prazo de produção definido. Job: ver o catálogo, escolher um produto, personalizar (tamanho, recheio, cobertura), adicionar a um orçamento e enviar a solicitação via WhatsApp para a confeiteira.

## Product Purpose

Site institucional + catálogo interativo para confeiteira, com carrinho de orçamento que envia pedido via WhatsApp e painel administrativo para gestão de produtos. Sucesso: visitante consegue navegar pelo catálogo, montar um orçamento e encaminhá-lo pelo WhatsApp em poucos cliques; confeiteira gerencia produtos, categorias e configurações pelo painel admin.

## Positioning

Confeitaria artesanal com atendimento personalizado via WhatsApp, bolos feitos sob encomenda com prazo de produção definido (padrão 7 dias úteis), sistema de orçamento integrado sem necessidade de cadastro do cliente.

## Operating Context

Navegação em dispositivos móveis e desktop; WhatsApp como canal principal de fechamento de pedido; cadastro de produtos e configuração de tema pelo painel admin protegido; upload de imagens de produtos via Supabase Storage.

## Capabilities and Constraints

- Catálogo público filtrado por categoria
- Detalhe do produto com galeria, seletor de opções (tamanho, recheio, cobertura), acréscimo de preço em tempo real, campo de observações
- Carrinho lateral (slide-over) com subtotal, edição de quantidade e remoção
- Finalização com formulário (nome, telefone, e-mail opcional, data desejada, entrega/retirada, endereço, observações gerais) e envio via link wa.me
- Painel admin: login, dashboard, CRUD produtos, CRUD categorias, configurações globais (WhatsApp, prazo, cores)
- Banco de dados: Supabase PostgreSQL com 7 tabelas (categories, products, product_images, product_options, product_option_values, admin_profiles, site_settings) e RLS
- Custo near-zero: Vercel Hobby + Supabase Free + link wa.me gratuito

## Brand Commitments

Nome: Confeitaria de Bolos. Paleta: tons pastéis rosa (primária #f8d5e1, destaque #d4a5b8, background #fff0f5). Tipografia: DM Sans (display/títulos), Inter (corpo/UI), Great Vibes (logotipo/assinatura). Tom: acolhedor, artesanal, carinhoso. Número WhatsApp padrão: 5511994246819 (exemplo do planejamento, a confirmar).

## Evidence on Hand

- planejamento.txt: brief completo com sitemap, modelo de dados, funcionalidades, design system, fluxo WhatsApp, roadmap e entregáveis (caminho: C:\Nemotron\planejamento.txt)
- supabase-schema.sql: SQL das 7 tabelas com RLS e dados de exemplo (caminho: C:\Nemotron\supabase-schema.sql)
- Implementação frontend existente em Next.js + Tailwind (páginas públicas e admin)

## Product Principles

1. Orçamento sem fricção: o cliente não precisa criar conta para solicitar um orçamento.
2. WhatsApp primeiro: o fechamento acontece pelo WhatsApp da confeiteira, não por checkout próprio.
3. Tudo gerenciável: confeiteira cadastra, edita e inativa produtos, categorias e configurações pelo painel admin.
4. Visual pastel rosa consistente em todo o site e no painel admin.
5. Custo operacional próximo de zero para começar.

## Accessibility & Inclusion

Contraste mínimo WCAG AA em texto de corpo e títulos; navegação por teclado em todo o site e painel admin; labels visíveis em todos os campos de formulário; mensagens de erro que nomeiam o problema e a recuperação.