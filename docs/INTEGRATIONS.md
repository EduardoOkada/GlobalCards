# Estratégia de integrações e dados globais

## Princípio: preço nativo primeiro

Toda oferta deve ser salva em sua moeda de origem. O usuário pode escolher a moeda de exibição, mas esse cálculo nunca deve sobrescrever preço, frete, data ou fonte originais.

```json
{
  "marketplace": "Mercari Japan",
  "externalId": "abc-123",
  "cardReference": "S-P-001",
  "country": "Japão",
  "language": "JA",
  "number": "001/S-P",
  "catalogCode": "S-P-001",
  "condition": "NM",
  "price": 11800,
  "shipping": 230,
  "currency": "JPY",
  "status": "active",
  "capturedAt": "2026-07-06T20:00:00-03:00",
  "url": "https://parceiro.exemplo/oferta/abc-123"
}
```

## Identidade mínima de uma carta

| Campo | Por que é necessário |
|---|---|
| `name` | Busca humana e match inicial |
| `country` e `language` | A mesma arte pode existir em regiões diferentes |
| `set`, `setCode` | Identifica a expansão e evita colisões entre coleções |
| `number` | Número impresso no cartão, quando existir |
| `catalogCode` | Identificador estável interno/da fonte, importante para promos |
| `numberingSystem` | Documenta a regra local: ocidental, S-P, código regional, promo etc. |
| `variant` e `rarity` | Separa reverse, SAR, Master Ball, holo, graded e demais versões |
| `currency`, `price`, `shipping` | Permite comparar custo total sem apagar a origem |

## Serviço de câmbio

O endpoint `/api/fx` trabalha com taxas relativas ao EUR e o frontend converte por:

```text
valor_convertido = valor_origem / taxa(EUR→moeda_origem) × taxa(EUR→moeda_destino)
```

O adaptador atual está em `server/src/fxProvider.js`. Ele consulta Frankfurter no backend, usa cache de 15 minutos e entra em modo `fallback` apenas para manter a demo navegável quando o provedor não responde.

Para produção:

1. Use um fornecedor comercial de FX se precisar de taxa intradiária, SLA ou distribuição comercial.
2. Salve `provider`, `rateDate`, `retrievedAt`, base e pares utilizados junto de cada snapshot calculado.
3. Separe conversão de relatórios do valor nativo e não misture a taxa atual com histórico antigo.
4. Exiba ao usuário a data da taxa e o modo de fallback.

## Fontes e marketplaces

| Região | Canais de referência | Estratégia correta |
|---|---|---|
| Brasil | MYP Cards, Liga Pokémon | API, feed ou parceria autorizada |
| EUA | TCGplayer, eBay | API/afiliado/parceria; separar vendas e anúncios |
| Europa | Cardmarket | Integração autorizada; idioma e condição são obrigatórios |
| Japão | Mercari, SNKRDUNK, lojas de singles | Feed/parceria; preservar `S-P`, código de set e promo |
| Tailândia | Shopee Thailand, lojas especializadas | Parceiro local; preservar idioma TH e moeda THB |
| China | Taobao/Xianyu, distribuidores autorizados | Acesso sob acordo; preservar códigos CHS/locais |
| Taiwan/Hong Kong | Carousell e lojas locais | Parceiro local; preservar CHT e TWD |
| Coreia do Sul | Bunjang e lojas locais | Parceiro local; preservar KR/KRW |

## Regras de qualidade

- Não usar scraping não autorizado para páginas de marketplace.
- Diferenciar `active` de `sold`.
- Normalizar condição, mas preservar o termo original da fonte.
- Deduplicar anúncios por URL/externalId, foto e timestamp, sem sobrepor dados históricos.
- Incluir origem e data de coleta em toda comparação.
