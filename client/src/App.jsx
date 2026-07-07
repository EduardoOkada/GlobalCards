import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight, ArrowUpRight, BellRing, Check, ChevronRight, CircleDollarSign,
  ExternalLink, Eye, Globe2, Heart, Info, LineChart, Menu, Package, RefreshCw,
  Search, ShieldCheck, SlidersHorizontal, Sparkles, TrendingUp, WalletCards, X
} from 'lucide-react';
import { api } from './api.js';

const currencyOptions = [
  ['BRL', 'Real (BRL)'], ['USD', 'Dólar (USD)'], ['EUR', 'Euro (EUR)'], ['JPY', 'Iene (JPY)'],
  ['CNY', 'Yuan (CNY)'], ['THB', 'Baht (THB)'], ['TWD', 'Dólar taiwanês (TWD)'],
  ['KRW', 'Won (KRW)'], ['IDR', 'Rupia indonésia (IDR)']
];

const fallbackRates = { EUR: 1, BRL: 6.18, USD: 1.08, JPY: 171.2, CNY: 7.82, THB: 38.35, TWD: 35.2, KRW: 1580, IDR: 17620 };

function convertMoney(value, from, to, rates = fallbackRates) {
  if (value === null || value === undefined) return 0;
  const fromRate = Number(rates[from] || fallbackRates[from] || 1);
  const toRate = Number(rates[to] || fallbackRates[to] || 1);
  return (Number(value) / fromRate) * toRate;
}

function money(value, currency) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency', currency, maximumFractionDigits: currency === 'JPY' || currency === 'KRW' || currency === 'IDR' ? 0 : 2
  }).format(Number(value || 0));
}

function useWishlist() {
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cardpulse-wishlist') || '[]'); }
    catch { return []; }
  });

  useEffect(() => localStorage.setItem('cardpulse-wishlist', JSON.stringify(wishlist)), [wishlist]);
  const toggle = (id) => setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  return { wishlist, toggle };
}

function App() {
  const [dashboard, setDashboard] = useState(null);
  const [cards, setCards] = useState([]);
  const [allCards, setAllCards] = useState([]);
  const [marketplaces, setMarketplaces] = useState([]);
  const [filterOptions, setFilterOptions] = useState({ sets: [], countries: [], languages: [], numberings: [] });
  const [fx, setFx] = useState({ rates: fallbackRates, date: '', provider: 'Carregando cotação', mode: 'loading' });
  const [currency, setCurrency] = useState(() => localStorage.getItem('cardpulse-currency') || 'BRL');
  const [filters, setFilters] = useState({ q: '', name: '', number: '', set: 'all', country: 'all', language: 'all', numbering: 'all', sort: 'relevance' });
  const [selectedCard, setSelectedCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [activeView, setActiveView] = useState('explorar');
  const [menuOpen, setMenuOpen] = useState(false);
  const { wishlist, toggle } = useWishlist();

  useEffect(() => localStorage.setItem('cardpulse-currency', currency), [currency]);

  const refreshFx = () => api.fx()
    .then((data) => setFx(data))
    .catch(() => setFx((current) => ({ ...current, mode: 'fallback', provider: 'Taxa demonstrativa local' })));

  useEffect(() => {
    Promise.all([api.dashboard(), api.marketplaces(), api.filters(), api.cards({ sort: 'relevance' }), refreshFx()])
      .then(([dashboardData, marketplaceData, filterData, allData]) => {
        setDashboard(dashboardData);
        setMarketplaces(marketplaceData.marketplaces);
        setFilterOptions(filterData);
        setAllCards(allData.items);
      })
      .catch((requestError) => setError(requestError.message));
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      api.cards(filters)
        .then((data) => setCards(data.items))
        .catch((requestError) => setError(requestError.message))
        .finally(() => setLoading(false));
    }, 180);
    return () => clearTimeout(timer);
  }, [filters]);

  const selectedRates = fx.rates || fallbackRates;
  const display = (value, sourceCurrency) => money(convertMoney(value, sourceCurrency, currency, selectedRates), currency);
  const savedCards = allCards.filter((item) => wishlist.includes(item.id));

  const updateFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }));
  const resetFilters = () => setFilters({ q: '', name: '', number: '', set: 'all', country: 'all', language: 'all', numbering: 'all', sort: 'relevance' });

  const openCard = async (cardId) => {
    try { setSelectedCard(await api.card(cardId)); }
    catch (requestError) { setToast(requestError.message); }
  };

  const createAlert = async (payload) => {
    try {
      const response = await api.createAlert(payload);
      setToast(response.message);
      return true;
    } catch (requestError) {
      setToast(requestError.message);
      return false;
    }
  };

  return (
    <div className="app-shell">
      <Header
        query={filters.q}
        onQuery={(value) => updateFilter('q', value)}
        activeView={activeView}
        onNavigate={setActiveView}
        wishlistCount={wishlist.length}
        currency={currency}
        onCurrency={setCurrency}
        menuOpen={menuOpen}
        onMenu={() => setMenuOpen((value) => !value)}
      />

      {error && <div className="error-banner">{error}</div>}
      {toast && <Toast message={toast} onClose={() => setToast('')} />}

      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={15} /> Preços globais, catálogo local</div>
            <h1>Cartas do mundo todo.<br /><span>Uma referência de preço.</span></h1>
            <p>Compare variantes brasileiras, japonesas, chinesas, tailandesas e outras sem misturar idioma, moeda ou sistema de numeração.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })}><Search size={17} /> Explorar catálogo</button>
              <button className="button button-ghost" onClick={() => setActiveView('colecao')}><WalletCards size={17} /> Minha coleção</button>
            </div>
            <div className="hero-footnote"><Check size={15} /> Passe o cursor sobre uma carta para abrir sua prévia ampliada.</div>
          </div>
          <HeroVisual currency={currency} fx={fx} />
        </section>

        <section className="notice-strip"><ShieldCheck size={17} /><span><strong>Demo funcional:</strong> valores e anúncios são demonstrativos. Para produção, use APIs, feeds autorizados ou parcerias comerciais por marketplace.</span></section>

        {dashboard && <StatsRow stats={dashboard.stats} display={display} />}

        {activeView === 'colecao' ? (
          <CollectionView cards={savedCards} saved={wishlist} onOpen={openCard} onToggle={toggle} display={display} />
        ) : (
          <>
            {dashboard && <MarketSection movers={dashboard.movers} signals={dashboard.marketSignals} onOpen={openCard} display={display} />}
            <section id="catalogo" className="catalog-section">
              <div className="section-heading">
                <div><div className="section-kicker">Catálogo multinacional</div><h2>Explore cartas monitoradas</h2><p>Filtre por coleção, país, idioma, Pokémon, número ou sistema de numeração.</p></div>
                <CurrencyStatus fx={fx} currency={currency} onRefresh={refreshFx} />
              </div>

              <FilterBar filters={filters} options={filterOptions} onChange={updateFilter} onReset={resetFilters} />

              <div className="catalog-meta"><span><Globe2 size={14} /> {loading ? 'Atualizando catálogo…' : `${cards.length} cartas encontradas em ${filterOptions.countries?.length || 0} mercados`}</span><span><Eye size={14} /> Prévia rápida por hover disponível em desktop</span></div>
              <div className="card-grid">
                {loading ? <SkeletonCards /> : cards.map((item) => <CardTile key={item.id} card={item} saved={wishlist.includes(item.id)} onSave={() => toggle(item.id)} onOpen={() => openCard(item.id)} display={display} />)}
                {!loading && cards.length === 0 && <EmptyState onReset={resetFilters} />}
              </div>
            </section>
            <ReferenceSection marketplaces={marketplaces} />
          </>
        )}
      </main>

      <Footer />
      {selectedCard && <CardDetail card={selectedCard} currency={currency} rates={selectedRates} display={display} saved={wishlist.includes(selectedCard.id)} onSave={() => toggle(selectedCard.id)} onClose={() => setSelectedCard(null)} onCreateAlert={createAlert} />}
    </div>
  );
}

function Header({ query, onQuery, activeView, onNavigate, wishlistCount, currency, onCurrency, menuOpen, onMenu }) {
  return <header className="site-header">
    <div className="header-inner">
      <button className="brand" onClick={() => onNavigate('explorar')}><span className="brand-mark"><LineChart size={19} /></span><span>Card<span>Pulse</span></span></button>
      <nav className="desktop-nav"><button className={activeView === 'explorar' ? 'active' : ''} onClick={() => onNavigate('explorar')}>Explorar</button><button onClick={() => document.getElementById('referencias')?.scrollIntoView({ behavior: 'smooth' })}>Mercados globais</button><button className={activeView === 'colecao' ? 'active' : ''} onClick={() => onNavigate('colecao')}>Coleção <b>{wishlistCount}</b></button></nav>
      <label className="top-search"><Search size={17} /><input value={query} onChange={(event) => onQuery(event.target.value)} placeholder="Busca global: Pikachu, 001/S-P…" /><kbd>⌘ K</kbd></label>
      <label className="currency-select" title="Moeda exibida"><CircleDollarSign size={15} /><select value={currency} onChange={(event) => onCurrency(event.target.value)}>{currencyOptions.map(([code, label]) => <option value={code} key={code}>{label}</option>)}</select></label>
      <button className="mobile-menu-button" onClick={onMenu}>{menuOpen ? <X /> : <Menu />}</button>
    </div>
    {menuOpen && <div className="mobile-menu"><button onClick={() => { onNavigate('explorar'); onMenu(); }}>Explorar</button><button onClick={() => { onNavigate('colecao'); onMenu(); }}>Minha coleção ({wishlistCount})</button><button onClick={() => { document.getElementById('referencias')?.scrollIntoView({ behavior: 'smooth' }); onMenu(); }}>Mercados globais</button><label>Moeda<select value={currency} onChange={(event) => onCurrency(event.target.value)}>{currencyOptions.map(([code, label]) => <option value={code} key={code}>{label}</option>)}</select></label></div>}
  </header>;
}

function HeroVisual({ currency, fx }) {
  return <div className="hero-visual" aria-hidden="true">
    <div className="hero-globe">JP<br />TH<br />CN<br />KR</div>
    <div className="hero-card hero-card-back">S-P<br /><b>001</b></div>
    <div className="hero-card hero-card-front"><small>PIKACHU</small><strong>001/S-P</strong><span>JP PROMO</span><div>✦</div></div>
    <div className="hero-rate"><span>Exibição em</span><strong>{currency}</strong><small>{fx.mode === 'live' ? 'cotação atualizada' : 'taxa de demonstração'}</small></div>
    <div className="hero-chip"><TrendingUp size={15} /> moedas normalizadas</div>
  </div>;
}

function StatsRow({ stats, display }) {
  const values = [
    { icon: <Package />, label: 'Cartas monitoradas', value: stats.tracked, note: 'Catálogo inicial global' },
    { icon: <Globe2 />, label: 'Mercados / países', value: stats.countries, note: 'País e idioma separados' },
    { icon: <Eye />, label: 'Ofertas comparadas', value: stats.activeOffers, note: 'Anúncios demonstrativos' },
    { icon: <WalletCards />, label: 'Coleção exemplo', value: display(stats.portfolioValue, stats.portfolioCurrency), note: `${stats.todayVariation >= 0 ? '+' : ''}${stats.todayVariation}% hoje`, positive: stats.todayVariation >= 0 }
  ];
  return <section className="stats-row">{values.map((item) => <article className="stat-card" key={item.label}><span className="stat-icon">{item.icon}</span><div><small>{item.label}</small><strong>{item.value}</strong><em className={item.positive ? 'positive' : ''}>{item.note}</em></div></article>)}</section>;
}

function MarketSection({ movers, signals, onOpen, display }) {
  return <section className="market-section">
    <div className="market-movers panel"><div className="panel-heading"><div><div className="section-kicker">Radar global</div><h2>Em alta esta semana</h2></div><button className="text-button" onClick={() => document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })}>Ver catálogo <ChevronRight size={16} /></button></div>
      <div className="mover-list">{movers.map((item) => <button className="mover-row" key={item.id} onClick={() => onOpen(item.id)}><CardThumb card={item} small /><div><strong>{item.name}</strong><span>{item.country} · {item.number}</span></div><div><b>{display(item.priceStats.fair, item.currency)}</b><span className={item.trend >= 0 ? 'positive-pill' : 'negative-pill'}>{item.trend >= 0 ? '+' : ''}{item.trend}%</span></div><ChevronRight size={17} /></button>)}</div>
    </div>
    <div className="signals-stack">{signals.map((signal, index) => <article className="signal-card" key={signal.title}><span>0{index + 1}</span><div><h3>{signal.title}</h3><p>{signal.copy}</p></div></article>)}</div>
  </section>;
}

function CurrencyStatus({ fx, currency, onRefresh }) {
  return <div className="currency-status"><div><span><CircleDollarSign size={14} /> Cotação em {currency}</span><small>{fx.mode === 'live' ? `${fx.provider} · ${fx.date}` : fx.note || fx.provider}</small></div><button onClick={onRefresh} title="Atualizar cotação"><RefreshCw size={15} /></button></div>;
}

function FilterBar({ filters, options, onChange, onReset }) {
  return <div className="filter-bar panel">
    <div className="filter-bar-heading"><span><SlidersHorizontal size={16} /> Filtros avançados</span><button onClick={onReset}>Limpar tudo</button></div>
    <label><span>Nome do Pokémon</span><input value={filters.name} onChange={(event) => onChange('name', event.target.value)} placeholder="Ex.: Gengar" /></label>
    <label><span>Número / código</span><input value={filters.number} onChange={(event) => onChange('number', event.target.value)} placeholder="001/S-P, 199/165…" /></label>
    <label><span>Coleção</span><select value={filters.set} onChange={(event) => onChange('set', event.target.value)}><option value="all">Todas</option>{options.sets?.map((value) => <option key={value}>{value}</option>)}</select></label>
    <label><span>País / mercado</span><select value={filters.country} onChange={(event) => onChange('country', event.target.value)}><option value="all">Todos</option>{options.countries?.map((value) => <option key={value}>{value}</option>)}</select></label>
    <label><span>Idioma</span><select value={filters.language} onChange={(event) => onChange('language', event.target.value)}><option value="all">Todos</option>{options.languages?.map((value) => <option key={value}>{value}</option>)}</select></label>
    <label><span>Numeração</span><select value={filters.numbering} onChange={(event) => onChange('numbering', event.target.value)}><option value="all">Todos os padrões</option>{options.numberings?.map((value) => <option key={value}>{value}</option>)}</select></label>
    <label><span>Ordenar</span><select value={filters.sort} onChange={(event) => onChange('sort', event.target.value)}><option value="relevance">Relevância</option><option value="low">Menor preço nativo</option><option value="high">Maior preço nativo</option><option value="trend">Maior alta</option><option value="country">País</option></select></label>
  </div>;
}

function CardTile({ card, saved, onSave, onOpen, display }) {
  return <article className="card-tile">
    <div className="card-image-wrap"><CardThumb card={card} /><button className={saved ? 'save-button saved' : 'save-button'} onClick={onSave} aria-label="Adicionar à coleção"><Heart size={16} fill={saved ? 'currentColor' : 'none'} /></button><span className="country-pill">{card.countryCode} · {card.language}</span>
      <div className="hover-preview"><div className="hover-preview-title"><Eye size={14} /> Prévia rápida</div><img src={card.image} alt={`Prévia ampliada de ${card.name}`} /><small>{card.catalogCode}</small></div>
    </div>
    <div className="card-content"><div className="card-title-row"><div><h3>{card.name}</h3><p>{card.number}</p></div><span className={card.trend >= 0 ? 'trend-up' : 'trend-down'}>{card.trend >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{Math.abs(card.trend)}%</span></div>
      <p className="card-set">{card.set} · {card.country}</p><p className="numbering-label">{card.numberingSystem}</p>
      <div className="price-block"><span>Preço justo</span><strong>{display(card.priceStats.fair, card.currency)}</strong><small>Origem: {card.currency} · vendas recentes</small></div>
      <div className="range-row"><span>Menor <b>{display(card.priceStats.min, card.currency)}</b></span><span>{card.activeOfferCount} ofertas</span></div><button className="details-button" onClick={onOpen}>Ver análise <ArrowUpRight size={15} /></button>
    </div>
  </article>;
}

function CardThumb({ card, small = false }) {
  const [failed, setFailed] = useState(false);
  return <div className={`card-thumb ${small ? 'small' : ''}`}>{failed ? <div className="fallback-card"><b>{card.name[0]}</b><span>{card.countryCode}</span></div> : <img src={card.image} alt={`Carta ${card.name}`} onError={() => setFailed(true)} />}</div>;
}

function CardDetail({ card, currency, rates, display, saved, onSave, onClose, onCreateAlert }) {
  const [tab, setTab] = useState('resumo');
  const [target, setTarget] = useState(() => Math.floor(convertMoney(card.priceStats.fair * 0.9, card.currency, currency, rates)));
  const [condition, setCondition] = useState('NM');
  const [created, setCreated] = useState(false);
  const [creating, setCreating] = useState(false);
  const historyValues = card.history.map((point) => convertMoney(point.price, card.currency, currency, rates));
  const min = Math.min(...historyValues), max = Math.max(...historyValues), range = max - min || 1;
  const points = historyValues.map((value, index) => `${(index / Math.max(historyValues.length - 1, 1)) * 100},${100 - ((value - min) / range) * 85 - 7}`).join(' ');

  const submit = async (event) => { event.preventDefault(); setCreating(true); const ok = await onCreateAlert({ cardId: card.id, targetPrice: target, currency, condition }); setCreating(false); if (ok) setCreated(true); };
  return <div className="modal-backdrop" role="dialog" aria-modal="true"><section className="detail-modal"><button className="modal-close" onClick={onClose}><X /></button>
    <div className="detail-hero"><CardThumb card={card} /><div className="detail-summary"><div className="detail-tags"><span>{card.country}</span><span>{card.language}</span><span>{card.currency}</span></div><h2>{card.name}</h2><p>{card.set} · {card.number} · {card.rarity}</p><div className="detail-price"><span>Preço justo convertido</span><strong>{display(card.priceStats.fair, card.currency)}</strong><small>Base original: {money(card.priceStats.fair, card.currency)} · {card.lastUpdated}</small></div><div className="detail-actions"><button className={saved ? 'button button-saved' : 'button button-ghost'} onClick={onSave}><Heart size={16} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Na coleção' : 'Salvar carta'}</button><button className="button button-primary" onClick={() => setTab('alerta')}><BellRing size={16} /> Criar alerta</button></div></div></div>
    <div className="detail-tabs">{[['resumo','Resumo'], ['ofertas','Ofertas'], ['alerta','Alerta']].map(([id,label]) => <button key={id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}>{label}</button>)}</div>
    {tab === 'resumo' && <div className="detail-body"><div className="overview-grid"><section className="data-panel chart-panel"><div className="panel-mini-heading"><span>Histórico</span><b>30 dias · {currency}</b></div><svg className="price-chart" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points={points} fill="none" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" /></svg><div className="chart-labels"><span>{display(min, currency)}</span><span>{display(max, currency)}</span></div></section>
      <section className="data-panel"><div className="panel-mini-heading"><span>Identidade da variante</span><Info size={15} /></div><dl className="identity-list"><div><dt>País</dt><dd>{card.country}</dd></div><div><dt>Idioma</dt><dd>{card.language}</dd></div><div><dt>Número exibido</dt><dd>{card.number}</dd></div><div><dt>Código de catálogo</dt><dd>{card.catalogCode}</dd></div><div><dt>Regra de numeração</dt><dd>{card.numberingSystem}</dd></div></dl></section>
      <section className="data-panel metric-panel"><div className="panel-mini-heading"><span>Mercado</span><b>{card.currency} nativo</b></div><div className="price-metric"><span>Menor anúncio</span><strong>{display(card.marketSnapshot.minListed, card.currency)}</strong></div><div className="price-metric"><span>Mediana de vendas</span><strong>{display(card.marketSnapshot.medianSold, card.currency)}</strong></div><div className="price-metric"><span>Amostra limpa</span><strong>{card.marketSnapshot.saleCount} vendas</strong></div><p className="method-note"><Info size={14} /> {card.marketSnapshot.methodology}</p></section>
      <section className="data-panel grade-panel"><div className="panel-mini-heading"><span>Condição e graduação</span><b>Moeda exibida: {currency}</b></div><div className="grade-list">{card.grades.map((grade) => <div key={grade.label}><span>{grade.label}</span><strong>{display(grade.price, card.currency)}</strong></div>)}</div></section></div></div>}
    {tab === 'ofertas' && <div className="offers-panel"><h3>Ofertas normalizadas</h3><p>Preço, frete, condição e moeda ficam separados para permitir auditoria e conversão transparente.</p><div className="offer-list">{card.offers.filter((offer) => !offer.sold).map((offer, index) => <article className="offer-row" key={offer.id}><span className="offer-rank">0{index + 1}</span><div className="offer-main"><strong>{offer.marketplace}</strong><span>{offer.seller} {offer.verified && <Check size={12} />}</span></div><div className="offer-meta"><span>{offer.condition}</span><small>{offer.stock} em estoque</small></div><div className="offer-value"><strong>{display(offer.price + offer.shipping, offer.currency)}</strong><span>{money(offer.price, offer.currency)} + {money(offer.shipping, offer.currency)} frete</span></div><a className="offer-button" href={offer.url} onClick={(event) => { if (offer.url === '#demo') event.preventDefault(); }} target="_blank" rel="noreferrer">Ver <ExternalLink size={13} /></a></article>)}</div></div>}
    {tab === 'alerta' && <form className="alert-form" onSubmit={submit}><div className="alert-icon"><BellRing /></div><div><h3>Defina um preço-alvo</h3><p>O alerta é salvo na moeda que você escolheu para visualização: <b>{currency}</b>.</p></div><div className="form-grid"><label>Preço-alvo em {currency}<input type="number" min="1" step="0.01" value={target} onChange={(event) => setTarget(event.target.value)} /></label><label>Condição<select value={condition} onChange={(event) => setCondition(event.target.value)}><option>NM</option><option>LP</option><option>PSA 8+</option><option>PSA 9+</option><option>PSA 10</option></select></label></div><button className="button button-primary" disabled={creating || created}>{created ? <><Check size={16} /> Alerta criado</> : <><BellRing size={16} /> {creating ? 'Criando…' : 'Criar alerta'}</>}</button><small className="form-disclaimer">Demo: o alerta fica em memória enquanto a API está ligada. Em produção, associe a um usuário e dispare email, push ou Discord.</small></form>}
  </section></div>;
}

function CollectionView({ cards, saved, onOpen, onToggle, display }) { const value = cards.reduce((sum, item) => sum + convertMoney(item.priceStats.fair, item.currency, 'BRL'), 0); return <section className="collection-view"><div className="section-heading"><div><div className="section-kicker">Minha coleção</div><h2>Cartas salvas</h2><p>Seu navegador guarda esta lista localmente nesta demonstração.</p></div><div className="collection-value"><span>Referência em BRL</span><strong>{money(value, 'BRL')}</strong></div></div>{cards.length ? <div className="card-grid collection-grid">{cards.map((item) => <CardTile key={item.id} card={item} saved={saved.includes(item.id)} onSave={() => onToggle(item.id)} onOpen={() => onOpen(item.id)} display={display} />)}</div> : <div className="empty-collection panel"><Heart size={28} /><h3>Nenhuma carta salva</h3><p>Use o coração no catálogo para criar a sua coleção de referência.</p></div>}</section>; }

function ReferenceSection({ marketplaces }) { return <section id="referencias" className="reference-section"><div className="section-heading"><div><div className="section-kicker">Referências de mercado</div><h2>Mercados internacionais e padrões de catálogo</h2><p>O CardPulse não une automaticamente variantes estrangeiras: cada fonte deve informar a moeda, o idioma, o país e o identificador próprio da impressão.</p></div></div><div className="reference-grid">{marketplaces.map((item) => <article className="market-card" key={`${item.name}-${item.country}`}><div><span className="market-country">{item.country}</span><strong>{item.name}</strong></div><p>{item.model}</p><dl><div><dt>Moeda</dt><dd>{item.currency}</dd></div><div><dt>Numeração</dt><dd>{item.numbering}</dd></div></dl><small>{item.status}</small></article>)}</div><div className="integration-note"><Info size={18} /><div><strong>Por que o identificador local importa?</strong><p>Promos japonesas como <b>001/S-P</b>, códigos de expansão como <b>SV2a</b>, e registros locais de idiomas asiáticos não devem ser normalizados apenas pelo nome do Pokémon. Guarde também o <i>catalogCode</i>, número de carta, país, idioma, versão e variante.</p></div></div></section>; }

function EmptyState({ onReset }) { return <div className="empty-state panel"><Search size={28} /><h3>Nenhuma carta encontrada</h3><p>Tente outro país, coleção, código ou número de carta.</p><button className="button button-primary" onClick={onReset}>Limpar filtros</button></div>; }
function SkeletonCards() { return <>{Array.from({ length: 8 }, (_, index) => <div className="skeleton-card" key={index}><span /><span /><span /></div>)}</>; }
function Toast({ message, onClose }) { return <div className="toast"><Check size={16} />{message}<button onClick={onClose}><X size={15} /></button></div>; }
function Footer() { return <footer className="site-footer"><div className="brand"><span className="brand-mark"><LineChart size={17} /></span><span>Card<span>Pulse</span></span></div><p>Demo de catálogo e monitoramento de cartas Pokémon. Marcas e imagens pertencem aos seus respectivos titulares.</p><span>React + Node + Express</span></footer>; }

export default App;
