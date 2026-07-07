# Estratégia de integrações

## O que integrar

| Domínio | Objetivo | Integração recomendada |
|---|---|---|
| Catálogo | Nome, número, coleção, imagem, raridade e idioma | API licenciada/autorizada ou base aberta com cache |
| Ofertas | Preço, frete, condição, estoque, vendedor e URL | API oficial, feed de parceiro ou CSV autorizado |
| Vendas concluídas | Histórico para o preço justo | Feed/API que disponibilize transações concluídas, quando permitido |
| Câmbio | Conversão de fontes internacionais | Serviço cambial com timestamp e taxa armazenados |
| Alertas | Email/push quando alvo é atingido | Resend/Postmark/FCM/OneSignal |

## Contrato de oferta normalizada

```json
{
  "marketplace": "Exemplo Marketplace",
  "externalId": "abc-123",
  "cardReference": "sv3pt5-199",
  "condition": "NM",
  "price": 615,
  "shipping": 21,
  "currency": "BRL",
  "status": "active",
  "capturedAt": "2026-07-06T20:00:00-03:00",
  "url": "https://parceiro.exemplo/oferta/abc-123"
}
```

## Regras importantes

- Prefira APIs, feeds oficiais e parcerias comerciais a coleta automatizada de páginas.
- Armazene preço, frete e moeda separadamente para permitir auditoria.
- Diferencie `active` (anúncio) de `sold` (venda concluída).
- Mantenha histórico imutável: não sobrescreva um snapshot antigo.
- Apresente transparência: origem, data de coleta, amostra e metodologia.
- Faça cache, respeite rate limits, termos de uso e requisitos de LGPD.
