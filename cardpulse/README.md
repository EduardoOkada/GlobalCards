# CardPulse

Protótipo full-stack de uma plataforma para **monitoramento e comparação de preços de cartas Pokémon**. O projeto foi pensado como peça de portfólio: frontend React responsivo, API em Node/Express e uma arquitetura que deixa integrações de catálogo e marketplaces separadas da interface.

![Status](https://img.shields.io/badge/status-prot%C3%B3tipo%20funcional-2563eb)
![Stack](https://img.shields.io/badge/stack-React%20%2B%20Node%20%2B%20Express-0f172a)

## O que já funciona

- Pesquisa por nome, número, coleção, idioma e raridade.
- Ordenação por relevância, menor preço, maior preço e tendência.
- Comparador de ofertas com preço, frete, condição, estoque e origem.
- Página de detalhes com histórico de 30 dias, condições/graduações e metodologia do preço justo.
- Motor demonstrativo de preço justo: **mediana de vendas concluídas após filtro de outliers por IQR**.
- Lista de desejos persistida no `localStorage`.
- Alertas de preço via API (em memória nesta demo).
- Painel de referências de produto e metodologia de dados.
- Layout responsivo, sem depender de framework de CSS.

> Os dados são fictícios/demonstrativos. O projeto **não coleta dados em tempo real** de nenhum marketplace.

## Como executar

Pré-requisito: Node.js 20+.

```bash
npm install
npm run dev
```

Depois, abra `http://localhost:5173`.

A API fica em `http://localhost:3001`.

Para gerar o build do frontend:

```bash
npm run build
```

## Estrutura

```text
cardpulse/
├── client/                 # React + Vite
│   ├── src/App.jsx          # Interface, componentes e interações
│   ├── src/api.js           # Cliente HTTP
│   └── src/styles.css       # Design system responsivo
├── server/                 # Node + Express
│   └── src/
│       ├── index.js         # Endpoints REST
│       ├── data.js          # Catálogo e ofertas demonstrativas
│       ├── metrics.js       # Mediana e remoção de outliers
│       ├── catalogProvider.js
│       └── marketplaceAdapter.js
└── docs/
    ├── ARCHITECTURE.md
    └── INTEGRATIONS.md
```

## Endpoints

| Método | Rota | Finalidade |
|---|---|---|
| `GET` | `/api/health` | Verifica a API |
| `GET` | `/api/dashboard` | Indicadores e cartas em alta |
| `GET` | `/api/cards` | Lista cartas; aceita `q`, `set`, `language`, `sort` |
| `GET` | `/api/cards/:id` | Detalhes, histórico, ofertas e métricas |
| `GET` | `/api/cards/:id/prices` | Histórico e snapshot de preço |
| `GET` | `/api/cards/:id/offers` | Ofertas ativas normalizadas |
| `POST` | `/api/alerts` | Cria alerta demonstrativo |
| `GET` | `/api/marketplaces` | Referências de marketplaces |

## Próximos passos para produção

1. **Banco de dados:** PostgreSQL + Prisma, com tabelas para `Card`, `Variant`, `Listing`, `Sale`, `PriceSnapshot`, `Watchlist` e `PriceAlert`.
2. **Autenticação:** Clerk, Auth.js ou JWT com refresh token.
3. **Catalogação:** sincronização em lote por API autorizada (por exemplo, Pokémon TCG API ou TCGdex), com cache e controle de rate limit.
4. **Dados de mercado:** feeds, APIs e/ou parcerias comerciais. A implantação não deve depender de scraping não autorizado.
5. **Jobs assíncronos:** Redis + BullMQ para sincronizar preços, recalcular snapshots e disparar alertas.
6. **Notificações:** Resend, Postmark, Firebase Cloud Messaging ou OneSignal.
7. **Qualidade do dado:** normalizar moeda, idioma, condição, variante, frete e impostos; guardar também a origem e o momento da coleta.
8. **Observabilidade:** logs estruturados, alertas de erro e rastreamento de qualidade por fonte.

## Observação de marca e dados

Pokémon e suas imagens/marcas pertencem aos seus respectivos titulares. O CardPulse é uma interface demonstrativa e não possui afiliação com MYP Cards, Liga Pokémon, TCGplayer, PriceCharting, Cardmarket, eBay ou Pokémon. Antes de publicar, confirme licenças, políticas de API, termos de uso e regras de proteção de dados aplicáveis.
