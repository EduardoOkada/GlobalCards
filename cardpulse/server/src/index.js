import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { cards, marketplaces } from './data.js';
import { marketSnapshot } from './metrics.js';

const app = express();
const port = Number(process.env.PORT || 3001);
const alerts = [];

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const normalize = (value = '') => value.toString().trim().toLowerCase();

const cardSummary = (card) => ({
  id: card.id,
  name: card.name,
  number: card.number,
  set: card.set,
  setCode: card.setCode,
  year: card.year,
  language: card.language,
  rarity: card.rarity,
  variant: card.variant,
  image: card.image,
  trend: card.trend,
  demand: card.demand,
  lastUpdated: card.lastUpdated,
  priceStats: card.priceStats,
  activeOfferCount: card.offers.filter((offer) => !offer.sold).length
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'CardPulse API', now: new Date().toISOString() });
});

app.get('/api/cards', (req, res) => {
  const { q = '', set = 'all', language = 'all', sort = 'relevance' } = req.query;
  const query = normalize(q);

  let result = cards.filter((card) => {
    const searchable = [card.name, card.number, card.set, card.setCode, card.rarity, card.language]
      .join(' ')
      .toLowerCase();
    const matchesQuery = !query || searchable.includes(query);
    const matchesSet = set === 'all' || card.set === set;
    const matchesLanguage = language === 'all' || card.language === language;
    return matchesQuery && matchesSet && matchesLanguage;
  });

  if (sort === 'low') result = [...result].sort((a, b) => a.priceStats.min - b.priceStats.min);
  if (sort === 'high') result = [...result].sort((a, b) => b.priceStats.median - a.priceStats.median);
  if (sort === 'trend') result = [...result].sort((a, b) => b.trend - a.trend);

  res.json({ items: result.map(cardSummary), total: result.length });
});

app.get('/api/cards/:id', (req, res) => {
  const card = cards.find((item) => item.id === req.params.id);
  if (!card) return res.status(404).json({ message: 'Carta não encontrada.' });

  res.json({
    ...card,
    marketSnapshot: marketSnapshot(card)
  });
});

app.get('/api/cards/:id/prices', (req, res) => {
  const card = cards.find((item) => item.id === req.params.id);
  if (!card) return res.status(404).json({ message: 'Carta não encontrada.' });
  res.json({ history: card.history, snapshot: marketSnapshot(card) });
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
  const movers = [...cards].sort((a, b) => b.trend - a.trend).slice(0, 3).map(cardSummary);

  res.json({
    stats: {
      tracked: cards.length,
      activeOffers: cards.reduce((sum, card) => sum + card.offers.filter((offer) => !offer.sold).length, 0),
      portfolioValue: totalCollection,
      todayVariation: Number(todayVariation.toFixed(1))
    },
    movers,
    marketSignals: [
      { title: 'Preço justo por vendas concluídas', copy: 'A mediana é priorizada para reduzir o impacto de anúncios fora do mercado.' },
      { title: 'Condição separada do preço', copy: 'NM, LP e cartas graduadas não entram na mesma referência de valor.' },
      { title: 'Alertas por alvo', copy: 'Acompanhe quedas de preço e reposição de estoque em um só painel.' }
    ]
  });
});

app.get('/api/marketplaces', (_req, res) => res.json({ marketplaces }));

app.get('/api/alerts', (_req, res) => res.json({ items: alerts }));

app.post('/api/alerts', (req, res) => {
  const { cardId, targetPrice, condition = 'NM', email = 'demo@cardpulse.local' } = req.body;
  const card = cards.find((item) => item.id === cardId);

  if (!card) return res.status(404).json({ message: 'Carta não encontrada.' });
  const parsedTarget = Number(targetPrice);
  if (!Number.isFinite(parsedTarget) || parsedTarget <= 0) {
    return res.status(400).json({ message: 'Informe um preço-alvo válido.' });
  }

  const alert = {
    id: `alert-${Date.now()}`,
    cardId,
    cardName: card.name,
    targetPrice: parsedTarget,
    condition,
    email,
    enabled: true,
    createdAt: new Date().toISOString()
  };

  alerts.unshift(alert);
  res.status(201).json({ item: alert, message: `Alerta criado para ${card.name}.` });
});

app.use((_req, res) => res.status(404).json({ message: 'Rota não encontrada.' }));

app.listen(port, () => {
  console.log(`CardPulse API disponível em http://localhost:${port}`);
});
