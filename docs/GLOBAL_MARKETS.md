# Mercados globais e numerologia de cartas

Esta página é uma referência de produto para definir conectores e regras de normalização. A disponibilidade de API, acesso a preços e direitos de redistribuição deve ser confirmada com cada plataforma antes de qualquer implantação comercial.

## Japão — JPY

- **Mercari Japan:** marketplace C2C amplamente usado no Japão, útil para observar singles, lotes e promos de revenda.
- **SNKRDUNK:** referência para mercado de colecionáveis e cards com foco em compra global/autenticação.
- **Lojas especializadas:** Cardrush, Hareruya e outras lojas podem ter sistemas próprios de catálogo e estoque.

A numeração japonesa frequentemente contém o código da expansão e pode ter promos fora da regra `número/total`, como `001/S-P`. O modelo deve preservar tanto o número físico quanto o código de catálogo.

## Tailândia — THB

O mercado tailandês reúne impressões em idioma tailandês, japonês e inglês; plataformas locais e lojas especializadas são relevantes para comparação de disponibilidade. Não assuma que o texto e a codificação terão equivalência direta com a impressão inglesa.

## China simplificada — CNY

Catálogos e promos podem usar identificadores locais. A correspondência deve incluir idioma `ZH-CN`, país, código local e arte/variante; não apenas nome em inglês. O conector deve ser feito por parceria com a fonte de dados.

## Taiwan/Hong Kong — TWD

Em geral, trate chinês tradicional como uma variante própria (`ZH-TW`) e mantenha `TWD` como moeda de origem. Canais de venda regionais podem listar variantes locais, japonesas e importadas no mesmo marketplace.

## Coreia do Sul — KRW

Além de idioma e set, preserve o código coreano quando disponível. Mercados C2C podem incluir descrições pouco padronizadas, então o pipeline deve usar validação de imagem/título/manual review antes de consolidar vendas.

## Indonésia — IDR

Impressões e promos locais devem guardar código, idioma e moeda de origem. O número de carta pode não ser comparável diretamente a uma impressão inglesa, mesmo quando o Pokémon e a arte parecem equivalentes.

## Regra para o CardPulse

```text
Não unir por:    nome do Pokémon
Não unir só por: número da carta
Unir por:        país + idioma + coleção + código + número + variante + raridade
```

## Leituras e referências usadas para o desenho do produto

- Cardmarket: diferencia idiomas ocidentais e asiáticos e explica filtros de idioma, condição e expansão.
- TCGplayer: usa dados de vendas recentes para seu conceito de Market Price.
- Mercari: referência de marketplace japonês C2C.
- SNKRDUNK: referência de mercado japonês/global de colecionáveis.
- Bunjang Global: referência de marketplace coreano para Pokémon.
- Shopee Thailand e lojas locais: referência de disponibilidade de singles tailandeses e importados.
- Frankfurter e ECB: referência para cotação por fonte institucional, mantendo o provedor desacoplado.
