const makeHistory = (values, startDay = 7) => values.map((price, index) => ({
  date: `2026-06-${String(startDay + index).padStart(2, '0')}`,
  price
}));

const card = (config) => ({
  variant: 'Holo',
  conditionScope: 'NM',
  demand: 'Alta',
  imageNotice: 'Prévia ilustrativa do catálogo. Confirme idioma, selo e variante antes da compra.',
  ...config
});

export const cards = [
  card({
    id: 'charizard-199-br',
    name: 'Charizard ex',
    number: '199/165',
    catalogCode: 'SV3PT5-199',
    numberingSystem: 'Ocidental — número/total da coleção',
    set: '151', setCode: 'MEW', year: 2023,
    country: 'Brasil', countryCode: 'BR', language: 'PT-BR', currency: 'BRL',
    rarity: 'Ilustração Especial Rara',
    image: 'https://images.pokemontcg.io/sv3pt5/199_hires.png',
    trend: 8.4, demand: 'Muito alta', lastUpdated: 'Hoje, 18:40',
    priceStats: { min: 560, median: 618, average: 629, max: 760, fair: 618 },
    history: makeHistory([571, 575, 578, 584, 590, 595, 603, 599, 607, 611, 615, 618]),
    offers: [
      { id: 'o-101', marketplace: 'MYP Cards', seller: 'Mestre TCG', condition: 'NM', price: 629, shipping: 18, currency: 'BRL', stock: 1, verified: true, url: '#demo' },
      { id: 'o-102', marketplace: 'Liga Pokémon', seller: 'Poke Vault', condition: 'NM', price: 615, shipping: 21, currency: 'BRL', stock: 1, verified: true, url: '#demo' },
      { id: 'o-103', marketplace: 'Mercado Livre', seller: 'Colecionador Prime', condition: 'LP', price: 560, shipping: 0, currency: 'BRL', stock: 1, verified: false, url: '#demo' }
    ],
    sales: [588, 602, 615, 615, 618, 620, 629, 642, 650, 670],
    grades: [{ label: 'Raw / NM', price: 618 }, { label: 'PSA 8', price: 790 }, { label: 'PSA 9', price: 1170 }, { label: 'PSA 10', price: 2450 }]
  }),
  card({
    id: 'gengar-271-en',
    name: 'Gengar VMAX',
    number: '271/264',
    catalogCode: 'SWSH8-271',
    numberingSystem: 'Ocidental — número/total da coleção',
    set: 'Fusão de Golpes', setCode: 'SWSH8', year: 2021,
    country: 'Estados Unidos', countryCode: 'US', language: 'EN', currency: 'USD',
    rarity: 'Arte Alternativa', image: 'https://images.pokemontcg.io/swsh8/271_hires.png',
    trend: 4.9, lastUpdated: 'Hoje, 17:50',
    priceStats: { min: 278, median: 305, average: 314, max: 385, fair: 305 },
    history: makeHistory([262, 266, 272, 278, 285, 288, 296, 300, 305, 308, 307, 305]),
    offers: [
      { id: 'o-201', marketplace: 'TCGplayer', seller: 'Mystic Vault', condition: 'NM', price: 299, shipping: 12, currency: 'USD', stock: 1, verified: true, url: '#demo' },
      { id: 'o-202', marketplace: 'eBay', seller: 'cardcorner', condition: 'LP', price: 278, shipping: 21, currency: 'USD', stock: 1, verified: true, url: '#demo' },
      { id: 'o-203', marketplace: 'PriceCharting', seller: 'Venda concluída', condition: 'NM', price: 305, shipping: 0, currency: 'USD', stock: 0, verified: true, sold: true, url: '#demo' }
    ],
    sales: [278, 286, 298, 301, 304, 305, 309, 315, 323],
    grades: [{ label: 'Raw / NM', price: 305 }, { label: 'PSA 8', price: 405 }, { label: 'PSA 9', price: 686 }, { label: 'PSA 10', price: 1725 }]
  }),
  card({
    id: 'pikachu-173-br',
    name: 'Pikachu', number: '173/165', catalogCode: 'SV3PT5-173',
    numberingSystem: 'Ocidental — número/total da coleção',
    set: '151', setCode: 'MEW', year: 2023,
    country: 'Brasil', countryCode: 'BR', language: 'PT-BR', currency: 'BRL',
    rarity: 'Ilustração Rara', image: 'https://images.pokemontcg.io/sv3pt5/173_hires.png',
    trend: -3.1, demand: 'Média', lastUpdated: 'Hoje, 18:28',
    priceStats: { min: 125, median: 142, average: 149, max: 185, fair: 142 },
    history: makeHistory([170, 168, 165, 158, 152, 149, 147, 145, 143, 146, 144, 142]),
    offers: [
      { id: 'o-301', marketplace: 'Liga Pokémon', seller: 'Trainers House', condition: 'NM', price: 142, shipping: 20, currency: 'BRL', stock: 3, verified: true, url: '#demo' },
      { id: 'o-302', marketplace: 'MYP Cards', seller: 'Mundo Card', condition: 'NM', price: 149, shipping: 16, currency: 'BRL', stock: 1, verified: true, url: '#demo' }
    ],
    sales: [138, 140, 142, 142, 144, 148, 150, 152],
    grades: [{ label: 'Raw / NM', price: 142 }, { label: 'PSA 8', price: 245 }, { label: 'PSA 9', price: 460 }, { label: 'PSA 10', price: 1280 }]
  }),
  card({
    id: 'umbreon-215-en',
    name: 'Umbreon VMAX', number: '215/203', catalogCode: 'SWSH7-215',
    numberingSystem: 'Ocidental — número/total da coleção',
    set: 'Evolving Skies', setCode: 'EVS', year: 2021,
    country: 'Estados Unidos', countryCode: 'US', language: 'EN', currency: 'USD',
    rarity: 'Arte Alternativa', image: 'https://images.pokemontcg.io/swsh7/215_hires.png',
    trend: 11.2, demand: 'Muito alta', lastUpdated: 'Hoje, 19:10',
    priceStats: { min: 575, median: 631, average: 647, max: 764, fair: 631 },
    history: makeHistory([529, 536, 553, 567, 581, 592, 606, 615, 620, 626, 634, 631]),
    offers: [
      { id: 'o-401', marketplace: 'TCGplayer', seller: 'Collectible Core', condition: 'NM', price: 612, shipping: 18, currency: 'USD', stock: 1, verified: true, url: '#demo' },
      { id: 'o-402', marketplace: 'eBay', seller: 'mintfactory', condition: 'NM', price: 644, shipping: 24, currency: 'USD', stock: 1, verified: true, url: '#demo' }
    ],
    sales: [586, 600, 615, 624, 631, 636, 648, 665],
    grades: [{ label: 'Raw / NM', price: 631 }, { label: 'PSA 8', price: 940 }, { label: 'PSA 9', price: 1640 }, { label: 'PSA 10', price: 4015 }]
  }),
  card({
    id: 'rayquaza-218-en',
    name: 'Rayquaza VMAX', number: '218/203', catalogCode: 'SWSH7-218',
    numberingSystem: 'Ocidental — número/total da coleção',
    set: 'Evolving Skies', setCode: 'EVS', year: 2021,
    country: 'Estados Unidos', countryCode: 'US', language: 'EN', currency: 'USD',
    rarity: 'Arte Alternativa', image: 'https://images.pokemontcg.io/swsh7/218_hires.png',
    trend: 1.8, demand: 'Alta', lastUpdated: 'Hoje, 16:55',
    priceStats: { min: 174, median: 188, average: 193, max: 230, fair: 188 },
    history: makeHistory([177, 178, 180, 181, 183, 184, 186, 185, 187, 187, 189, 188]),
    offers: [
      { id: 'o-501', marketplace: 'TCGplayer', seller: 'Holo House', condition: 'NM', price: 184, shipping: 7, currency: 'USD', stock: 1, verified: true, url: '#demo' },
      { id: 'o-502', marketplace: 'Cardmarket', seller: 'Dragon Vault', condition: 'NM', price: 175, shipping: 4, currency: 'EUR', stock: 2, verified: true, url: '#demo' }
    ],
    sales: [177, 181, 184, 186, 188, 189, 192, 196],
    grades: [{ label: 'Raw / NM', price: 188 }, { label: 'PSA 8', price: 272 }, { label: 'PSA 9', price: 500 }, { label: 'PSA 10', price: 1645 }]
  }),
  card({
    id: 'mew-232-br',
    name: 'Mew ex', number: '232/091', catalogCode: 'SV4PT5-232',
    numberingSystem: 'Ocidental — número/total da coleção',
    set: 'Destinos de Paldea', setCode: 'PAF', year: 2024,
    country: 'Brasil', countryCode: 'BR', language: 'PT-BR', currency: 'BRL',
    rarity: 'Ilustração Especial Rara', image: 'https://images.pokemontcg.io/sv4pt5/232_hires.png',
    trend: -5.6, demand: 'Alta', lastUpdated: 'Hoje, 18:15',
    priceStats: { min: 340, median: 379, average: 390, max: 458, fair: 379 },
    history: makeHistory([445, 438, 425, 420, 410, 405, 400, 390, 385, 381, 378, 379]),
    offers: [
      { id: 'o-601', marketplace: 'MYP Cards', seller: 'Shiny TCG', condition: 'NM', price: 389, shipping: 18, currency: 'BRL', stock: 1, verified: true, url: '#demo' },
      { id: 'o-602', marketplace: 'Liga Pokémon', seller: 'Fênix Cards', condition: 'NM', price: 379, shipping: 19, currency: 'BRL', stock: 2, verified: true, url: '#demo' }
    ],
    sales: [360, 370, 375, 378, 380, 382, 390, 405],
    grades: [{ label: 'Raw / NM', price: 379 }, { label: 'PSA 8', price: 560 }, { label: 'PSA 9', price: 1020 }, { label: 'PSA 10', price: 2600 }]
  }),
  card({
    id: 'pikachu-001-sp-jp',
    name: 'Pikachu', number: '001/S-P', catalogCode: 'S-P-001',
    numberingSystem: 'Japonês — promo S-P (não usa total da coleção)',
    set: 'S-P Promos', setCode: 'S-P', year: 2020,
    country: 'Japão', countryCode: 'JP', language: 'JA', currency: 'JPY',
    rarity: 'Promo', image: 'https://images.pokemontcg.io/swshp/SWSH001_hires.png',
    trend: 6.7, demand: 'Alta', lastUpdated: 'Hoje, 06:30 JST',
    priceStats: { min: 9800, median: 12500, average: 13100, max: 16800, fair: 12500 },
    history: makeHistory([10300, 10600, 10850, 11200, 11500, 11700, 11950, 12200, 12300, 12600, 12400, 12500]),
    offers: [
      { id: 'o-701', marketplace: 'Mercari Japan', seller: 'tokyo-card-lab', condition: 'NM', price: 11800, shipping: 230, currency: 'JPY', stock: 1, verified: false, url: '#demo' },
      { id: 'o-702', marketplace: 'SNKRDUNK', seller: 'Authenticated seller', condition: 'NM', price: 12800, shipping: 850, currency: 'JPY', stock: 1, verified: true, url: '#demo' },
      { id: 'o-703', marketplace: 'Cardrush', seller: 'Cardrush', condition: 'NM', price: 12500, shipping: 0, currency: 'JPY', stock: 2, verified: true, url: '#demo' }
    ],
    sales: [10800, 11300, 11800, 12200, 12500, 12700, 13200, 14100],
    grades: [{ label: 'Raw / NM', price: 12500 }, { label: 'PSA 8', price: 18400 }, { label: 'PSA 9', price: 30200 }, { label: 'PSA 10', price: 76000 }]
  }),
  card({
    id: 'charizard-201-165-jp',
    name: 'Charizard ex', number: '201/165', catalogCode: 'SV2A-201',
    numberingSystem: 'Japonês — código de expansão + número/total',
    set: 'Pokémon Card 151', setCode: 'SV2a', year: 2023,
    country: 'Japão', countryCode: 'JP', language: 'JA', currency: 'JPY',
    rarity: 'SAR', image: 'https://images.pokemontcg.io/sv3pt5/199_hires.png',
    trend: 3.2, demand: 'Muito alta', lastUpdated: 'Hoje, 07:10 JST',
    priceStats: { min: 28500, median: 33800, average: 35200, max: 46500, fair: 33800 },
    history: makeHistory([30400, 30800, 31500, 32200, 32900, 33400, 33600, 34000, 34200, 34000, 33500, 33800]),
    offers: [
      { id: 'o-801', marketplace: 'Mercari Japan', seller: 'card_hobby_jp', condition: 'NM', price: 32900, shipping: 230, currency: 'JPY', stock: 1, verified: false, url: '#demo' },
      { id: 'o-802', marketplace: 'SNKRDUNK', seller: 'Authenticated seller', condition: 'NM', price: 34500, shipping: 850, currency: 'JPY', stock: 1, verified: true, url: '#demo' }
    ],
    sales: [30000, 31200, 32500, 33400, 33800, 34100, 35500, 37000],
    grades: [{ label: 'Raw / NM', price: 33800 }, { label: 'PSA 8', price: 48600 }, { label: 'PSA 9', price: 81000 }, { label: 'PSA 10', price: 214000 }]
  }),
  card({
    id: 'pikachu-promo-chs',
    name: 'Pikachu', number: 'PROMO-CHS 001', catalogCode: 'CHS-P-001',
    numberingSystem: 'China simplificada — identificador local/promocional',
    set: 'Promos China Simplificada', setCode: 'CHS-P', year: 2024,
    country: 'China', countryCode: 'CN', language: 'ZH-CN', currency: 'CNY',
    rarity: 'Promo', image: 'https://images.pokemontcg.io/swshp/SWSH001_hires.png',
    trend: 9.1, demand: 'Alta', lastUpdated: 'Hoje, 13:00 CST',
    priceStats: { min: 360, median: 430, average: 445, max: 590, fair: 430 },
    history: makeHistory([340, 348, 356, 370, 384, 396, 405, 412, 420, 436, 428, 430]),
    offers: [
      { id: 'o-901', marketplace: 'Taobao / parceiro', seller: 'cn-tcg-store', condition: 'NM', price: 420, shipping: 24, currency: 'CNY', stock: 1, verified: false, url: '#demo' },
      { id: 'o-902', marketplace: 'Xianyu / parceiro', seller: 'shenzhen-pika', condition: 'NM', price: 360, shipping: 18, currency: 'CNY', stock: 1, verified: false, url: '#demo' }
    ],
    sales: [365, 390, 405, 418, 430, 438, 455, 470],
    grades: [{ label: 'Raw / NM', price: 430 }, { label: 'PSA 8', price: 650 }, { label: 'PSA 9', price: 1050 }, { label: 'PSA 10', price: 2800 }]
  }),
  card({
    id: 'gengar-vmax-th',
    name: 'Gengar VMAX', number: 'S8-TH 271/264', catalogCode: 'S8-TH-271',
    numberingSystem: 'Tailândia — código local de expansão + número',
    set: 'Fusão de Golpes — Thai', setCode: 'S8-TH', year: 2022,
    country: 'Tailândia', countryCode: 'TH', language: 'TH', currency: 'THB',
    rarity: 'SR', image: 'https://images.pokemontcg.io/swsh8/271_hires.png',
    trend: 7.6, demand: 'Alta', lastUpdated: 'Hoje, 11:40 ICT',
    priceStats: { min: 3750, median: 4550, average: 4690, max: 6200, fair: 4550 },
    history: makeHistory([3900, 3950, 4100, 4160, 4210, 4350, 4400, 4480, 4600, 4620, 4520, 4550]),
    offers: [
      { id: 'o-1001', marketplace: 'Shopee Thailand / parceiro', seller: 'bangkok-card-store', condition: 'NM', price: 4400, shipping: 70, currency: 'THB', stock: 1, verified: false, url: '#demo' },
      { id: 'o-1002', marketplace: 'Pokesona Thailand', seller: 'Pokesona', condition: 'NM', price: 4700, shipping: 0, currency: 'THB', stock: 1, verified: true, url: '#demo' }
    ],
    sales: [3820, 4100, 4350, 4470, 4550, 4600, 4880, 5140],
    grades: [{ label: 'Raw / NM', price: 4550 }, { label: 'PSA 8', price: 6900 }, { label: 'PSA 9', price: 11800 }, { label: 'PSA 10', price: 29300 }]
  }),
  card({
    id: 'charizard-cht',
    name: 'Charizard ex', number: 'SV2aC 201/165', catalogCode: 'SV2aC-201',
    numberingSystem: 'Chinês tradicional — código de coleção local',
    set: 'Pokémon 151 — Tradicional', setCode: 'SV2aC', year: 2024,
    country: 'Taiwan / Hong Kong', countryCode: 'TW', language: 'ZH-TW', currency: 'TWD',
    rarity: 'SAR', image: 'https://images.pokemontcg.io/sv3pt5/199_hires.png',
    trend: 2.3, demand: 'Alta', lastUpdated: 'Hoje, 12:20 CST',
    priceStats: { min: 3650, median: 4380, average: 4530, max: 5900, fair: 4380 },
    history: makeHistory([4100, 4160, 4200, 4250, 4320, 4380, 4410, 4440, 4500, 4450, 4370, 4380]),
    offers: [
      { id: 'o-1101', marketplace: 'Carousell / parceiro', seller: 'taipei-collector', condition: 'NM', price: 4300, shipping: 80, currency: 'TWD', stock: 1, verified: false, url: '#demo' },
      { id: 'o-1102', marketplace: 'Loja Taiwan / parceiro', seller: 'tcg-taiwan', condition: 'NM', price: 4480, shipping: 0, currency: 'TWD', stock: 2, verified: true, url: '#demo' }
    ],
    sales: [3820, 4000, 4250, 4340, 4380, 4450, 4660, 5000],
    grades: [{ label: 'Raw / NM', price: 4380 }, { label: 'PSA 8', price: 6700 }, { label: 'PSA 9', price: 11200 }, { label: 'PSA 10', price: 30800 }]
  }),
  card({
    id: 'gengar-vmax-kr',
    name: 'Gengar VMAX', number: 'S8-KR 271/264', catalogCode: 'S8-KR-271',
    numberingSystem: 'Coreano — código local de expansão + número',
    set: 'Fusão de Golpes — Coreano', setCode: 'S8-KR', year: 2022,
    country: 'Coreia do Sul', countryCode: 'KR', language: 'KO', currency: 'KRW',
    rarity: 'HR', image: 'https://images.pokemontcg.io/swsh8/271_hires.png',
    trend: -1.4, demand: 'Média', lastUpdated: 'Hoje, 14:05 KST',
    priceStats: { min: 238000, median: 278000, average: 289000, max: 365000, fair: 278000 },
    history: makeHistory([290000, 287000, 285000, 283000, 280000, 278000, 277000, 281000, 278000, 276000, 275000, 278000]),
    offers: [
      { id: 'o-1201', marketplace: 'Bunjang Global', seller: 'seoul-card-life', condition: 'NM', price: 275000, shipping: 17000, currency: 'KRW', stock: 1, verified: false, url: '#demo' },
      { id: 'o-1202', marketplace: 'TCGBox / parceiro', seller: 'korean-tcgbox', condition: 'NM', price: 290000, shipping: 0, currency: 'KRW', stock: 1, verified: true, url: '#demo' }
    ],
    sales: [245000, 262000, 270000, 275000, 278000, 284000, 293000, 305000],
    grades: [{ label: 'Raw / NM', price: 278000 }, { label: 'PSA 8', price: 420000 }, { label: 'PSA 9', price: 720000 }, { label: 'PSA 10', price: 1900000 }]
  }),
  card({
    id: 'mew-promo-id',
    name: 'Mew ex', number: 'PROMO-ID 014', catalogCode: 'ID-P-014',
    numberingSystem: 'Indonésio — promoção/identificador local',
    set: 'Promos Indonésia', setCode: 'ID-P', year: 2024,
    country: 'Indonésia', countryCode: 'ID', language: 'ID', currency: 'IDR',
    rarity: 'Promo', image: 'https://images.pokemontcg.io/sv4pt5/232_hires.png',
    trend: 5.1, demand: 'Média', lastUpdated: 'Hoje, 12:15 WIB',
    priceStats: { min: 950000, median: 1200000, average: 1240000, max: 1650000, fair: 1200000 },
    history: makeHistory([1010000, 1040000, 1090000, 1120000, 1150000, 1190000, 1210000, 1240000, 1230000, 1210000, 1190000, 1200000]),
    offers: [
      { id: 'o-1301', marketplace: 'Tokopedia / parceiro', seller: 'jakarta-tcg', condition: 'NM', price: 1150000, shipping: 22000, currency: 'IDR', stock: 1, verified: false, url: '#demo' },
      { id: 'o-1302', marketplace: 'Shopee Indonesia / parceiro', seller: 'indo-pokemon-card', condition: 'NM', price: 1230000, shipping: 15000, currency: 'IDR', stock: 1, verified: false, url: '#demo' }
    ],
    sales: [980000, 1070000, 1140000, 1190000, 1200000, 1250000, 1320000, 1410000],
    grades: [{ label: 'Raw / NM', price: 1200000 }, { label: 'PSA 8', price: 1750000 }, { label: 'PSA 9', price: 2950000 }, { label: 'PSA 10', price: 8300000 }]
  })
];

export const marketplaces = [
  { name: 'MYP Cards', country: 'Brasil', currency: 'BRL', model: 'Catálogo, ofertas e coleção', numbering: 'Ocidental', status: 'Referência de UX / parceria necessária' },
  { name: 'Liga Pokémon', country: 'Brasil', currency: 'BRL', model: 'Busca e variação de preços', numbering: 'Ocidental', status: 'Referência de UX / parceria necessária' },
  { name: 'TCGplayer', country: 'Estados Unidos', currency: 'USD', model: 'Preço de mercado por vendas recentes', numbering: 'Ocidental', status: 'API / parceria' },
  { name: 'Cardmarket', country: 'Europa', currency: 'EUR', model: 'Filtros por idioma e condição', numbering: 'Ocidental + asiático', status: 'Integração autorizada' },
  { name: 'Mercari Japan', country: 'Japão', currency: 'JPY', model: 'Mercado C2C / promoss e lotes', numbering: 'JP / S-P / códigos de set', status: 'Parceiro ou feed autorizado' },
  { name: 'SNKRDUNK', country: 'Japão / Global', currency: 'JPY', model: 'Singles e autenticação', numbering: 'JP / asiático', status: 'Parceiro ou feed autorizado' },
  { name: 'Shopee Thailand + lojas locais', country: 'Tailândia', currency: 'THB', model: 'Singles locais e importados', numbering: 'TH / código de set', status: 'Parceiro ou feed autorizado' },
  { name: 'Taobao / Xianyu', country: 'China', currency: 'CNY', model: 'Mercado local / anúncios C2C', numbering: 'CHS / promo local', status: 'Acesso sob acordo comercial' },
  { name: 'Carousell', country: 'Taiwan / Hong Kong / Singapura', currency: 'TWD', model: 'Mercado C2C regional', numbering: 'CHT / JP / promo', status: 'Parceiro ou feed autorizado' },
  { name: 'Bunjang Global', country: 'Coreia do Sul', currency: 'KRW', model: 'Revenda local e global', numbering: 'KR / código local', status: 'Parceiro ou feed autorizado' }
];

export const supportedCurrencies = ['BRL', 'USD', 'EUR', 'JPY', 'CNY', 'THB', 'TWD', 'KRW', 'IDR'];
