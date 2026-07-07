import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { cards, marketplaces, supportedCurrencies } from './data.js';
import { marketSnapshot } from './metrics.js';
import { getLatestFxRates } from './fxProvider.js';

const app = express();
const port = Number(process.env.PORT || 3001);
const alerts = [];

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const normalize = (value = '') => value.toString().trim().toLowerCase();
const unique = (values) => [...new Set(values)].sort((a, b) => a.localeCompare(b, 'pt-BR'));

const cardSummary = (card) => ({
  id: card.id,
  name: card.name,
  number: card.number,
  catalogCode: card.catalogCode,
  numberingSystem: card.numberingSystem,
  set: card.set,
  setCode: card.setCode,
  year: card.year,
  country: card.country,
  countryCode: card.countryCode,
  language: card.language,
  currency: card.currency,
  rarity: card.rarity,
  variant: card.variant,
  image: card.image,
  imageNotice: card.imageNotice,
  trend: card.trend,
  demand: card.demand,
  lastUpdated: card.lastUpdated,
  priceStats: card.priceStats,
  activeOfferCount: card.offers.filter((offer) => !offer.sold).length
});

function getFilters() {
  return {
    sets: unique(cards.map((card) => card.set)),
    countries: unique(cards.map((card) => card.country)),
    languages: unique(cards.map((card) => card.language)),
    numberings: unique(cards.map((card) => card.numberingSystem)),
    currencies: supportedCurrencies
  };
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'CardPulse API', now: new Date().toISOString() });
});

app.get('/api/filters', (_req, res) => res.json(getFilters()));

app.get('/api/fx', async (_req, res) => {
  const snapshot = await getLatestFxRates();
  res.set('Cache-Control', 'public, max-age=900');
  res.json(snapshot);
});

app.get('/api/cards', (req, res) => {
  const {
    q = '', name = '', number = '', set = 'all', country = 'all', language = 'all',
    numbering = 'all', sort = 'relevance'
  } = req.query;
  const globalQuery = normalize(q);
  const nameQuery = normalize(name);
  const numberQuery = normalize(number).replaceAll(' ', '');

  let result = cards.filter((item) => {
    const searchable = [item.name, item.number, item.catalogCode, item.set, item.setCode, item.rarity, item.language, item.country, item.numberingSystem]
      .join(' ').toLowerCase();
    const matchesGlobal = !globalQuery || searchable.includes(globalQuery);
    const matchesName = !nameQuery || normalize(item.name).includes(nameQuery);
    const matchesNumber = !numberQuery || normalize(item.number).replaceAll(' ', '').includes(numberQuery) || normalize(item.catalogCode).replaceAll(' ', '').includes(numberQuery);
    const matchesSet = set === 'all' || item.set === set;
    const matchesCountry = country === 'all' || item.country === country;
    const matchesLanguage = language === 'all' || item.language === language;
    const matchesNumbering = numbering === 'all' || item.numberingSystem === numbering;
    return matchesGlobal && matchesName && matchesNumber && matchesSet && matchesCountry && matchesLanguage && matchesNumbering;
  });

  if (sort === 'low') result = [...result].sort((a, b) => a.priceStats.min - b.priceStats.min);
  if (sort === 'high') result = [...result].sort((a, b) => b.priceStats.median - a.priceStats.median);
  if (sort === 'trend') result = [...result].sort((a, b) => b.trend - a.trend);
  if (sort === 'country') result = [...result].sort((a, b) => a.country.localeCompare(b.country, 'pt-BR'));

  res.json({ items: result.map(cardSummary), total: result.length, filters: getFilters() });
});

app.get('/api/cards/:id', (req, res) => {
  const card = cards.find((item) => item.id === req.params.id);
  if (!card) return res.status(404).json({ message: 'Carta não encontrada.' });

  res.json({ ...card, marketSnapshot: marketSnapshot(card) });
});

app.get('/api/cards/:id/prices', (req, res) => {
  const card = cards.find((item) => item.id === req.params.id);
  if (!card) return res.status(404).json({ message: 'Carta não encontrada.' });
  res.json({ history: card.history, currency: card.currency, snapshot: marketSnapshot(card) });
});

app.get('/api/cards/:id/offers', (req, res) => {
  const card = cards.find((item) => item.id === req.params.id);
  if (!card) return res.status(404).json({ message: 'Carta não encontrada.' });
  res.json({ offers: card.offers.filter((offer) => !offer.sold) });
});

app.get('/api/dashboard', (_req, res) => {
  const portfolio = [cards[0], cards[2], cards[5]];
  const totalCollection = portfolio.reduce((sum, card) => sum + card.priceStats.median, 0);
  const todayVariation = portfolio.reduce((sum, card) => sum + card.trend, 0) / portfolio.length;
  const movers = [...cards].sort((a, b) => b.trend - a.trend).slice(0, 4).map(cardSummary);

  res.json({
    stats: {
      tracked: cards.length,
      countries: unique(cards.map((card) => card.country)).length,
      activeOffers: cards.reduce((sum, card) => sum + card.offers.filter((offer) => !offer.sold).length, 0),
      portfolioValue: totalCollection,
      portfolioCurrency: 'BRL',
      todayVariation: Number(todayVariation.toFixed(1))
    },
    movers,
    marketSignals: [
      { title: 'Identidade global da carta', copy: 'País, idioma, código de catálogo e sistema de numeração são armazenados separadamente.' },
      { title: 'Preço por moeda de origem', copy: 'Valores são mantidos na moeda do anúncio e convertidos apenas na visualização.' },
      { title: 'Mediana de vendas', copy: 'O preço justo prioriza vendas concluídas e ignora outliers por IQR.' }
    ]
  });
});

app.get('/api/marketplaces', (_req, res) => res.json({ marketplaces }));

app.get('/api/alerts', (_req, res) => res.json({ items: alerts }));

app.post('/api/alerts', (req, res) => {
  const { cardId, targetPrice, currency = 'BRL', condition = 'NM', email = 'demo@cardpulse.local' } = req.body;
  const card = cards.find((item) => item.id === cardId);

  if (!card) return res.status(404).json({ message: 'Carta não encontrada.' });
  const parsedTarget = Number(targetPrice);
  if (!Number.isFinite(parsedTarget) || parsedTarget <= 0) {
    return res.status(400).json({ message: 'Informe um preço-alvo válido.' });
  }
  if (!supportedCurrencies.includes(currency)) {
    return res.status(400).json({ message: 'Moeda não suportada.' });
  }

  const alert = {
    id: `alert-${Date.now()}`,
    cardId,
    cardName: card.name,
    targetPrice: parsedTarget,
    currency,
    condition,
    email,
    enabled: true,
    createdAt: new Date().toISOString()
  };

  alerts.unshift(alert);
  res.status(201).json({ item: alert, message: `Alerta criado para ${card.name} em ${currency}.` });
});

app.use((_req, res) => res.status(404).json({ message: 'Rota não encontrada.' }));

app.listen(port, () => {
  console.log(`CardPulse API disponível em http://localhost:${port}`);
});
