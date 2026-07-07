# Arquitetura proposta

```text
[React / Vite]
      │ REST
      ▼
[Node + Express API]
      ├── Catálogo canônico
      ├── Serviço de normalização
      ├── Motor de preço justo
      ├── Alertas
      └── Banco de dados (produção)
             ▲
             │ jobs agendados
[Adaptadores de origem]
  ├── API / feed autorizado de catálogo
  ├── API / parceria de marketplace
  └── importação CSV autorizada
```

## Identidade da carta

Uma carta deve ser modelada pela composição abaixo:

```text
jogo + coleção + número + idioma + variante + raridade + condição + graduação
```

Exemplo: `Pokémon | 151 | 199/165 | PT-BR | Holo | Ilustração Especial Rara | NM | Raw`.

Essa granularidade evita comparar acidentalmente a mesma arte em idiomas, acabamentos ou estados diferentes.

## Preço justo

1. Priorizar vendas concluídas, porque anúncios ativos são apenas intenções de preço.
2. Separar condição e graduação antes do cálculo.
3. Remover outliers com o intervalo interquartil (IQR).
4. Usar mediana como referência principal.
5. Mostrar menor oferta e custo total como oportunidade de compra, não como valor de mercado.

## Modelo relacional sugerido

```text
Card 1─N CardVariant 1─N Listing
CardVariant 1─N CompletedSale
CardVariant 1─N PriceSnapshot
User 1─N WatchlistItem
User 1─N PriceAlert
Marketplace 1─N Listing
```
