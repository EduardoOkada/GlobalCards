# CardPulse — Catálogo global de cartas Pokémon

Protótipo full-stack para monitorar preços de cartas Pokémon em vários mercados. A aplicação trata cada impressão como uma variante independente, preservando **país, idioma, moeda, código de catálogo e sistema de numeração**. Isso é essencial para não misturar, por exemplo, uma promo japonesa `001/S-P`, uma variante tailandesa com código local e uma carta ocidental `199/165`.

> Os dados, preços, cartas e anúncios são demonstrativos. Nenhum marketplace é coletado automaticamente neste projeto.

## Novidades desta versão

- Catálogo expandido com amostras de Brasil, EUA, Japão, China, Tailândia, Taiwan/Hong Kong, Coreia do Sul e Indonésia.
- Campos próprios para `country`, `language`, `currency`, `catalogCode`, `number` e `numberingSystem`.
- Filtros por **nome do Pokémon**, número/código, coleção, país, idioma, padrão de numeração e ordenação.
- **Prévia rápida por hover**: em desktop, passe o cursor sobre uma carta para abrir uma imagem ampliada com código de catálogo.
- Seletor global de moeda: BRL, USD, EUR, JPY, CNY, THB, TWD, KRW e IDR.
- Endpoint de câmbio com cache de 15 minutos; a interface mantém os valores nativos e converte apenas para exibição.
- Referências de mercados internacionais e um painel explicando o porquê de preservar numerologias regionais.

## Stack

- Frontend: React + Vite + JavaScript + CSS puro
- Backend: Node.js + Express
- Integração de câmbio: adaptador server-side para Frankfurter; se indisponível, há fallback local de demonstração

## Como executar

Pré-requisito: Node.js 20+.

```bash
npm install
npm run dev
```

- Frontend: `http://localhost:5173`
- API: `http://localhost:3001`

Build de produção do frontend:

```bash
npm run build
```

## Principais endpoints

| Método | Rota | Finalidade |
|---|---|---|
| GET | `/api/cards` | Lista cartas e aceita filtros `q`, `name`, `number`, `set`, `country`, `language`, `numbering`, `sort` |
| GET | `/api/cards/:id` | Mostra detalhe, ofertas, histórico, condições e métricas |
| GET | `/api/filters` | Retorna coleções, países, idiomas e sistemas de numeração disponíveis |
| GET | `/api/fx` | Cotações relativas ao EUR, data, fonte e status de fallback |
| GET | `/api/marketplaces` | Referências de mercados e possíveis modelos de integração |
| POST | `/api/alerts` | Cria alerta demonstrativo com moeda e condição |

## Modelo de identidade global

```json
{
  "name": "Pikachu",
  "country": "Japão",
  "language": "JA",
  "currency": "JPY",
  "number": "001/S-P",
  "catalogCode": "S-P-001",
  "numberingSystem": "Japonês — promo S-P (não usa total da coleção)",
  "set": "S-P Promos",
  "variant": "Holo"
}
```

Não faça correspondência de cartas apenas por nome: `Pikachu` pode representar diversas impressões com moedas, idiomas, artes, selos e códigos diferentes.

## Câmbio e a referência ao Google

O Google oferece conversão em sua interface de busca/Finance, mas **não há uma API pública geral de câmbio do Google Finance apropriada para integrar diretamente neste projeto**. Por isso a implementação usa um adaptador substituível para Frankfurter, que agrega dados institucionais de bancos centrais e permite cotação atual e histórica sem expor credenciais no frontend. O endpoint foi isolado em `server/src/fxProvider.js`; uma integração comercial de FX pode substituir esse arquivo sem alterar o React.

A cotação não altera o dado auditável: preços, fretes e vendas continuam armazenados na moeda original. A conversão é apenas uma camada de visualização e deve guardar `provider`, `date`, `base`, `rate` e timestamp em produção.

## Documentação complementar

- `docs/ARCHITECTURE.md`: arquitetura e caminhos de evolução.
- `docs/INTEGRATIONS.md`: contrato de integração de ofertas e câmbio.
- `docs/GLOBAL_MARKETS.md`: mercados de referência e notas sobre numerações asiáticas.

## Publicação responsável

- Prefira APIs oficiais, feeds, CSVs autorizados ou parcerias comerciais a scraping de páginas.
- Guarde separadamente preço, frete, moeda, condição, país, data de captura e origem.
- Diferencie listagem ativa de venda concluída.
- Converta moedas no backend para relatórios, preservando sempre o valor original.
- Antes de publicar, verifique termos de uso, licenças de imagens/marcas e requisitos de LGPD.
