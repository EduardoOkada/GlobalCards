const makeHistory = (values) => values.map((price, index) => ({
  date: `2026-06-${String(index + 7).padStart(2, '0')}`,
  price
}));

export const cards = [
  {
    id: 'charizard-199',
    name: 'Charizard ex',
    number: '199/165',
    set: '151',
    setCode: 'MEW',
    year: 2023,
    language: 'PT-BR',
    rarity: 'Ilustração Especial Rara',
    variant: 'Holo',
    image: 'https://images.pokemontcg.io/sv3pt5/199_hires.png',
    trend: 8.4,
    demand: 'Muito alta',
    lastUpdated: 'Hoje, 18:40',
    priceStats: { min: 560, median: 618, average: 629, max: 760, fair: 618 },
    history: makeHistory([571, 575, 578, 584, 590, 595, 603, 599, 607, 611, 615, 618]),
    offers: [
      { id: 'o-101', marketplace: 'MYP Cards', seller: 'Mestre TCG', condition: 'NM', price: 629, shipping: 18, stock: 1, verified: true, url: '#demo' },
      { id: 'o-102', marketplace: 'Liga Pokémon', seller: 'Poke Vault', condition: 'NM', price: 615, shipping: 21, stock: 1, verified: true, url: '#demo' },
      { id: 'o-103', marketplace: 'Mercado Livre', seller: 'Colecionador Prime', condition: 'LP', price: 560, shipping: 0, stock: 1, verified: false, url: '#demo' },
      { id: 'o-104', marketplace: 'Cardmarket', seller: 'EuroCards', condition: 'NM', price: 722, shipping: 0, stock: 2, verified: true, url: '#demo' }
    ],
    sales: [588, 602, 615, 615, 618, 620, 629, 642, 650, 670],
    grades: [
      { label: 'Raw / NM', price: 618 },
      { label: 'PSA 8', price: 790 },
      { label: 'PSA 9', price: 1170 },
      { label: 'PSA 10', price: 2450 }
    ]
  },
  {
    id: 'gengar-271',
    name: 'Gengar VMAX',
    number: '271/264',
    set: 'Fusão de Golpes',
    setCode: 'SWSH8',
    year: 2021,
    language: 'EN',
    rarity: 'Arte Alternativa',
    variant: 'Holo',
    image: 'https://images.pokemontcg.io/swsh8/271_hires.png',
    trend: 4.9,
    demand: 'Alta',
    lastUpdated: 'Hoje, 17:50',
    priceStats: { min: 1575, median: 1730, average: 1778, max: 2120, fair: 1730 },
    history: makeHistory([1490, 1510, 1525, 1575, 1602, 1618, 1660, 1672, 1690, 1710, 1735, 1730]),
    offers: [
      { id: 'o-201', marketplace: 'TCGplayer', seller: 'Mystic Vault', condition: 'NM', price: 1695, shipping: 75, stock: 1, verified: true, url: '#demo' },
      { id: 'o-202', marketplace: 'MYP Cards', seller: 'Black Flame', condition: 'NM', price: 1820, shipping: 18, stock: 1, verified: true, url: '#demo' },
      { id: 'o-203', marketplace: 'PriceCharting', seller: 'Venda concluída', condition: 'NM', price: 1730, shipping: 0, stock: 0, verified: true, sold: true, url: '#demo' },
      { id: 'o-204', marketplace: 'eBay', seller: 'cardcorner', condition: 'LP', price: 1575, shipping: 118, stock: 1, verified: true, url: '#demo' }
    ],
    sales: [1580, 1640, 1680, 1690, 1710, 1720, 1740, 1790, 1830],
    grades: [
      { label: 'Raw / NM', price: 1730 },
      { label: 'PSA 8', price: 2300 },
      { label: 'PSA 9', price: 3900 },
      { label: 'PSA 10', price: 9800 }
    ]
  },
  {
    id: 'pikachu-173',
    name: 'Pikachu',
    number: '173/165',
    set: '151',
    setCode: 'MEW',
    year: 2023,
    language: 'PT-BR',
    rarity: 'Ilustração Rara',
    variant: 'Holo',
    image: 'https://images.pokemontcg.io/sv3pt5/173_hires.png',
    trend: -3.1,
    demand: 'Média',
    lastUpdated: 'Hoje, 18:28',
    priceStats: { min: 125, median: 142, average: 149, max: 185, fair: 142 },
    history: makeHistory([170, 168, 165, 158, 152, 149, 147, 145, 143, 146, 144, 142]),
    offers: [
      { id: 'o-301', marketplace: 'Liga Pokémon', seller: 'Trainers House', condition: 'NM', price: 142, shipping: 20, stock: 3, verified: true, url: '#demo' },
      { id: 'o-302', marketplace: 'MYP Cards', seller: 'Mundo Card', condition: 'NM', price: 149, shipping: 16, stock: 1, verified: true, url: '#demo' },
      { id: 'o-303', marketplace: 'Mercado Livre', seller: 'PokeDeals', condition: 'LP', price: 125, shipping: 13, stock: 1, verified: false, url: '#demo' }
    ],
    sales: [138, 140, 142, 142, 144, 148, 150, 152],
    grades: [
      { label: 'Raw / NM', price: 142 },
      { label: 'PSA 8', price: 245 },
      { label: 'PSA 9', price: 460 },
      { label: 'PSA 10', price: 1280 }
    ]
  },
  {
    id: 'umbreon-215',
    name: 'Umbreon VMAX',
    number: '215/203',
    set: 'Evolving Skies',
    setCode: 'EVS',
    year: 2021,
    language: 'EN',
    rarity: 'Arte Alternativa',
    variant: 'Holo',
    image: 'https://images.pokemontcg.io/swsh7/215_hires.png',
    trend: 11.2,
    demand: 'Muito alta',
    lastUpdated: 'Hoje, 19:10',
    priceStats: { min: 3120, median: 3425, average: 3510, max: 4150, fair: 3425 },
    history: makeHistory([2870, 2910, 3000, 3075, 3150, 3210, 3290, 3335, 3370, 3400, 3440, 3425]),
    offers: [
      { id: 'o-401', marketplace: 'TCGplayer', seller: 'Collectible Core', condition: 'NM', price: 3320, shipping: 95, stock: 1, verified: true, url: '#demo' },
      { id: 'o-402', marketplace: 'eBay', seller: 'mintfactory', condition: 'NM', price: 3490, shipping: 120, stock: 1, verified: true, url: '#demo' },
      { id: 'o-403', marketplace: 'MYP Cards', seller: 'Elite Trainer', condition: 'NM', price: 4150, shipping: 0, stock: 1, verified: true, url: '#demo' }
    ],
    sales: [3180, 3250, 3325, 3400, 3425, 3450, 3510, 3600],
    grades: [
      { label: 'Raw / NM', price: 3425 },
      { label: 'PSA 8', price: 5100 },
      { label: 'PSA 9', price: 8900 },
      { label: 'PSA 10', price: 21800 }
    ]
  },
  {
    id: 'rayquaza-218',
    name: 'Rayquaza VMAX',
    number: '218/203',
    set: 'Evolving Skies',
    setCode: 'EVS',
    year: 2021,
    language: 'EN',
    rarity: 'Arte Alternativa',
    variant: 'Holo',
    image: 'https://images.pokemontcg.io/swsh7/218_hires.png',
    trend: 1.8,
    demand: 'Alta',
    lastUpdated: 'Hoje, 16:55',
    priceStats: { min: 940, median: 1015, average: 1044, max: 1240, fair: 1015 },
    history: makeHistory([955, 960, 972, 980, 988, 995, 1002, 1000, 1008, 1010, 1019, 1015]),
    offers: [
      { id: 'o-501', marketplace: 'TCGplayer', seller: 'Holo House', condition: 'NM', price: 1000, shipping: 68, stock: 1, verified: true, url: '#demo' },
      { id: 'o-502', marketplace: 'Cardmarket', seller: 'Dragon Vault', condition: 'NM', price: 1040, shipping: 0, stock: 2, verified: true, url: '#demo' },
      { id: 'o-503', marketplace: 'Liga Pokémon', seller: 'Mestre do Jogo', condition: 'LP', price: 940, shipping: 22, stock: 1, verified: true, url: '#demo' }
    ],
    sales: [960, 980, 990, 1000, 1015, 1020, 1040, 1060],
    grades: [
      { label: 'Raw / NM', price: 1015 },
      { label: 'PSA 8', price: 1470 },
      { label: 'PSA 9', price: 2700 },
      { label: 'PSA 10', price: 8900 }
    ]
  },
  {
    id: 'mew-232',
    name: 'Mew ex',
    number: '232/091',
    set: 'Destinos de Paldea',
    setCode: 'PAF',
    year: 2024,
    language: 'PT-BR',
    rarity: 'Ilustração Especial Rara',
    variant: 'Holo',
    image: 'https://images.pokemontcg.io/sv4pt5/232_hires.png',
    trend: -5.6,
    demand: 'Alta',
    lastUpdated: 'Hoje, 18:15',
    priceStats: { min: 340, median: 379, average: 390, max: 458, fair: 379 },
    history: makeHistory([445, 438, 425, 420, 410, 405, 400, 390, 385, 381, 378, 379]),
    offers: [
      { id: 'o-601', marketplace: 'MYP Cards', seller: 'Shiny TCG', condition: 'NM', price: 389, shipping: 18, stock: 1, verified: true, url: '#demo' },
      { id: 'o-602', marketplace: 'Liga Pokémon', seller: 'Fênix Cards', condition: 'NM', price: 379, shipping: 19, stock: 2, verified: true, url: '#demo' },
      { id: 'o-603', marketplace: 'Mercado Livre', seller: 'Mew Store', condition: 'LP', price: 340, shipping: 0, stock: 1, verified: false, url: '#demo' }
    ],
    sales: [360, 370, 375, 378, 380, 382, 390, 405],
    grades: [
      { label: 'Raw / NM', price: 379 },
      { label: 'PSA 8', price: 560 },
      { label: 'PSA 9', price: 1020 },
      { label: 'PSA 10', price: 2600 }
    ]
  }
];

export const marketplaces = [
  { name: 'MYP Cards', region: 'Brasil', model: 'Marketplace / coleção', status: 'Referência de UX' },
  { name: 'Liga Pokémon', region: 'Brasil', model: 'Busca e variação de preços', status: 'Referência de UX' },
  { name: 'TCGplayer', region: 'EUA', model: 'Market price por vendas', status: 'Referência de metodologia' },
  { name: 'PriceCharting', region: 'Global', model: 'Histórico / graduações', status: 'Referência de metodologia' },
  { name: 'Cardmarket', region: 'Europa', model: 'Price trend e médias', status: 'Referência de metodologia' }
];
