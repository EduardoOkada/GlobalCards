import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight, ArrowUpRight, BellRing, BookOpen, CheckCircle2, ChevronDown,
  CircleHelp, Eye, Gauge, Heart, LayoutDashboard, LineChart, Menu, Package,
  Search, ShieldCheck, Sparkles, TrendingUp, WalletCards, X
} from 'lucide-react';
import { api } from './api.js';

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const formatMoney = (value) => money.format(value || 0);

function useWishlist() {
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cardpulse-wishlist') || '[]'); }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('cardpulse-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggle = (id) => setWishlist((current) => current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id]);

  return { wishlist, toggle };
}

function App() {
  const [dashboard, setDashboard] = useState(null);
  const [cards, setCards] = useState([]);
  const [marketplaces, setMarketplaces] = useState([]);
  const [query, setQuery] = useState('');
  const [setFilter, setSetFilter] = useState('all');
  const [language, setLanguage] = useState('all');
  const [sort, setSort] = useState('relevance');
  const [selectedCard, setSelectedCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [activeView, setActiveView] = useState('explorar');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const { wishlist, toggle } = useWishlist();

  useEffect(() => {
    Promise.all([api.dashboard(), api.marketplaces()])
      .then(([dashboardData, marketplaceData]) => {
        setDashboard(dashboardData);
        setMarketplaces(marketplaceData.marketplaces);
      })
      .catch((requestError) => setError(requestError.message));
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setLoading(true);
      api.cards({ q: query, set: setFilter, language, sort })
        .then((data) => setCards(data.items))
        .catch((requestError) => setError(requestError.message))
        .finally(() => setLoading(false));
    }, 220);

    return () => clearTimeout(timeout);
  }, [query, setFilter, language, sort]);

  const availableSets = useMemo(() => [...new Set(cards.map((card) => card.set))], [cards]);
  const savedCards = cards.filter((card) => wishlist.includes(card.id));

  const openCard = async (cardId) => {
    try {
      const data = await api.card(cardId);
      setSelectedCard(data);
    } catch (requestError) {
      setToast(requestError.message);
    }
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
        query={query}
        onQuery={setQuery}
        activeView={activeView}
        onNavigate={setActiveView}
        wishlistCount={wishlist.length}
        mobileOpen={showMobileMenu}
        onMobileToggle={() => setShowMobileMenu((value) => !value)}
      />

      {error && <div className="error-banner">{error}</div>}
      {toast && <Toast message={toast} onClose={() => setToast('')} />}

      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={15} /> Inteligência para colecionadores</div>
            <h1>Encontre o preço justo.<br /><span>Compre com confiança.</span></h1>
            <p>Compare ofertas, acompanhe vendas e monitore a sua coleção Pokémon em um só lugar.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })}>
                <Search size={18} /> Pesquisar cartas
              </button>
              <button className="button button-ghost" onClick={() => setActiveView('colecao')}>
                <WalletCards size={18} /> Minha coleção
              </button>
            </div>
            <div className="hero-footnote">
              <CheckCircle2 size={16} /> Preço justo calculado por mediana de vendas e controle de outliers.
            </div>
          </div>
          <HeroVisual />
        </section>

        <section className="notice-strip" aria-label="Aviso sobre a demo">
          <ShieldCheck size={18} />
          <span><strong>Protótipo funcional:</strong> os valores e ofertas exibidos são demonstrativos. Integrações reais devem usar APIs, feeds autorizados ou parcerias comerciais.</span>
        </section>

        {dashboard && <StatsRow stats={dashboard.stats} />}

        {activeView === 'colecao' ? (
          <CollectionView cards={savedCards} onOpenCard={openCard} wishlist={wishlist} onToggle={toggle} />
        ) : (
          <>
            {dashboard && <MarketSection movers={dashboard.movers} signals={dashboard.marketSignals} onOpenCard={openCard} />}
            <section id="catalogo" className="catalog-section">
              <div className="section-heading">
                <div>
                  <div className="section-kicker">Catálogo e comparação</div>
                  <h2>Explore cartas monitoradas</h2>
                  <p>Pesquise por nome, número, coleção, idioma ou raridade.</p>
                </div>
                <div className="catalog-count">{loading ? 'Atualizando...' : `${cards.length} cartas encontradas`}</div>
              </div>

              <Filters
                setFilter={setFilter}
                language={language}
                sort={sort}
                onSetFilter={setSetFilter}
                onLanguage={setLanguage}
                onSort={setSort}
                availableSets={availableSets}
              />

              <div className="catalog-layout">
                <aside className="desktop-filter-panel">
                  <FilterPanel setFilter={setFilter} language={language} onSetFilter={setSetFilter} onLanguage={setLanguage} availableSets={availableSets} />
                </aside>
                <div className="card-grid">
                  {loading ? <SkeletonCards /> : cards.map((card) => (
                    <CardTile key={card.id} card={card} saved={wishlist.includes(card.id)} onSave={() => toggle(card.id)} onOpen={() => openCard(card.id)} />
                  ))}
                  {!loading && cards.length === 0 && <EmptyState onReset={() => { setQuery(''); setSetFilter('all'); setLanguage('all'); }} />}
                </div>
              </div>
            </section>

            <ReferenceSection marketplaces={marketplaces} />
          </>
        )}
      </main>

      <Footer />
      {selectedCard && <CardDetail card={selectedCard} saved={wishlist.includes(selectedCard.id)} onSave={() => toggle(selectedCard.id)} onClose={() => setSelectedCard(null)} onCreateAlert={createAlert} />}
    </div>
  );
}

function Header({ query, onQuery, activeView, onNavigate, wishlistCount, mobileOpen, onMobileToggle }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <button className="brand" onClick={() => onNavigate('explorar')} aria-label="CardPulse, início">
          <span className="brand-mark"><LineChart size={20} /></span>
          <span>Card<span>Pulse</span></span>
        </button>
        <nav className="desktop-nav">
          <button className={activeView === 'explorar' ? 'active' : ''} onClick={() => onNavigate('explorar')}>Explorar</button>
          <button onClick={() => document.getElementById('como-funciona')?.scrollIntoView({ behavior: 'smooth' })}>Como funciona</button>
          <button className={activeView === 'colecao' ? 'active' : ''} onClick={() => onNavigate('colecao')}>Coleção <span className="nav-badge">{wishlistCount}</span></button>
        </nav>
        <label className="top-search" aria-label="Buscar carta">
          <Search size={18} />
          <input value={query} onChange={(event) => onQuery(event.target.value)} placeholder="Busque Charizard, 199/165..." />
          <kbd>⌘ K</kbd>
        </label>
        <button className="avatar" title="Perfil demonstrativo">EO</button>
        <button className="mobile-menu-button" onClick={onMobileToggle} aria-label="Abrir menu">{mobileOpen ? <X /> : <Menu />}</button>
      </div>
      {mobileOpen && (
        <div className="mobile-menu">
          <button onClick={() => { onNavigate('explorar'); onMobileToggle(); }}>Explorar</button>
          <button onClick={() => { onNavigate('colecao'); onMobileToggle(); }}>Minha coleção ({wishlistCount})</button>
          <button onClick={() => { document.getElementById('como-funciona')?.scrollIntoView({ behavior: 'smooth' }); onMobileToggle(); }}>Como funciona</button>
        </div>
      )}
    </header>
  );
}

function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="orbit orbit-one" /><div className="orbit orbit-two" />
      <div className="mini-card mini-card-back"><span>TCG</span></div>
      <div className="mini-card mini-card-front">
        <div className="mini-card-top"><span>GENGAR VMAX</span><span>330</span></div>
        <div className="card-art"><span>✦</span></div>
        <div className="mini-card-copy"><strong>R$ 1.730</strong><small>Preço justo</small></div>
      </div>
      <div className="pulse-panel">
        <div><span>30 dias</span><strong>+4,9%</strong></div>
        <svg viewBox="0 0 160 42" preserveAspectRatio="none"><polyline points="0,36 18,32 32,34 50,25 69,27 82,18 98,22 117,13 137,16 160,5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
      <div className="floating-chip">Preço em movimento <TrendingUp size={15} /></div>
    </div>
  );
}

function StatsRow({ stats }) {
  const cards = [
    { icon: <Package />, label: 'Cartas monitoradas', value: stats.tracked.toLocaleString('pt-BR'), note: 'Catálogo inicial' },
    { icon: <Eye />, label: 'Ofertas comparadas', value: stats.activeOffers.toLocaleString('pt-BR'), note: 'Dados demonstrativos' },
    { icon: <WalletCards />, label: 'Valor da coleção', value: formatMoney(stats.portfolioValue), note: `${stats.todayVariation > 0 ? '+' : ''}${stats.todayVariation}% hoje`, positive: stats.todayVariation >= 0 },
    { icon: <BellRing />, label: 'Alertas inteligentes', value: 'Ativos', note: 'Crie metas de preço' }
  ];
  return <section className="stats-row">{cards.map((item) => <div className="stat-card" key={item.label}><div className="stat-icon">{item.icon}</div><div><span>{item.label}</span><strong>{item.value}</strong><small className={item.positive ? 'positive' : ''}>{item.note}</small></div></div>)}</section>;
}

function MarketSection({ movers, signals, onOpenCard }) {
  return (
    <section className="market-section">
      <div className="market-movers panel">
        <div className="panel-heading"><div><div className="section-kicker">Radar de mercado</div><h2>Em alta esta semana</h2></div><button className="text-button">Ver relatório <ArrowUpRight size={16} /></button></div>
        <div className="mover-list">
          {movers.map((card) => <button className="mover-row" key={card.id} onClick={() => onOpenCard(card.id)}>
            <CardThumb card={card} small />
            <div className="mover-name"><strong>{card.name}</strong><span>{card.number} · {card.set}</span></div>
            <div className="mover-price"><strong>{formatMoney(card.priceStats.median)}</strong><span className={card.trend >= 0 ? 'positive-pill' : 'negative-pill'}>{card.trend >= 0 ? '+' : ''}{card.trend}%</span></div>
            <ArrowUpRight size={18} />
          </button>)}
        </div>
      </div>
      <div className="signals-stack">
        {signals.map((signal, index) => <article className="signal-card" key={signal.title}>
          <span className="signal-number">0{index + 1}</span><div><h3>{signal.title}</h3><p>{signal.copy}</p></div>
        </article>)}
      </div>
    </section>
  );
}

function Filters({ setFilter, language, sort, onSetFilter, onLanguage, onSort, availableSets }) {
  return <div className="mobile-filter-row">
    <select value={setFilter} onChange={(event) => onSetFilter(event.target.value)}><option value="all">Todas as coleções</option>{availableSets.map((set) => <option key={set} value={set}>{set}</option>)}</select>
    <select value={language} onChange={(event) => onLanguage(event.target.value)}><option value="all">Todos os idiomas</option><option value="PT-BR">Português</option><option value="EN">Inglês</option></select>
    <select value={sort} onChange={(event) => onSort(event.target.value)}><option value="relevance">Relevância</option><option value="low">Menor preço</option><option value="high">Maior preço</option><option value="trend">Maior alta</option></select>
  </div>;
}

function FilterPanel({ setFilter, language, onSetFilter, onLanguage, availableSets }) {
  return <div className="filter-panel panel">
    <div className="filter-title"><span>Filtros</span><button onClick={() => { onSetFilter('all'); onLanguage('all'); }}>Limpar</button></div>
    <div className="filter-group"><strong>Coleção</strong><button className={setFilter === 'all' ? 'filter-option checked' : 'filter-option'} onClick={() => onSetFilter('all')}>Todas as coleções</button>{availableSets.map((set) => <button key={set} className={setFilter === set ? 'filter-option checked' : 'filter-option'} onClick={() => onSetFilter(set)}>{set}</button>)}</div>
    <div className="filter-group"><strong>Idioma</strong><button className={language === 'all' ? 'filter-option checked' : 'filter-option'} onClick={() => onLanguage('all')}>Todos</button><button className={language === 'PT-BR' ? 'filter-option checked' : 'filter-option'} onClick={() => onLanguage('PT-BR')}>Português (BR)</button><button className={language === 'EN' ? 'filter-option checked' : 'filter-option'} onClick={() => onLanguage('EN')}>Inglês</button></div>
    <div className="filter-group"><strong>Condição</strong><label className="checkbox-row"><input type="checkbox" defaultChecked /> Near Mint (NM)</label><label className="checkbox-row"><input type="checkbox" /> Lightly Played (LP)</label><label className="checkbox-row"><input type="checkbox" /> Graduadas</label></div>
  </div>;
}

function CardTile({ card, saved, onSave, onOpen }) {
  return <article className="card-tile">
    <div className="card-image-wrap"><CardThumb card={card} /><button className={saved ? 'save-button saved' : 'save-button'} onClick={onSave} title="Adicionar à lista de desejos"><Heart size={17} fill={saved ? 'currentColor' : 'none'} /></button><span className="language-pill">{card.language}</span></div>
    <div className="card-content">
      <div className="card-title-row"><div><h3>{card.name}</h3><p>{card.number} · {card.setCode}</p></div><span className={card.trend >= 0 ? 'trend-up' : 'trend-down'}>{card.trend >= 0 ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}{Math.abs(card.trend)}%</span></div>
      <p className="rarity">{card.rarity}</p>
      <div className="price-block"><span>Preço justo</span><strong>{formatMoney(card.priceStats.fair)}</strong><small>Baseado em vendas recentes</small></div>
      <div className="range-row"><span>Menor oferta <strong>{formatMoney(card.priceStats.min)}</strong></span><span>{card.activeOfferCount} ofertas</span></div>
      <button className="details-button" onClick={onOpen}>Ver análise <ArrowUpRight size={16} /></button>
    </div>
  </article>;
}

function CardThumb({ card, small = false }) {
  const [imgError, setImgError] = useState(false);
  return <div className={`card-thumb ${small ? 'small' : ''}`}>{!imgError ? <img src={card.image} alt={`Carta ${card.name}`} onError={() => setImgError(true)} /> : <div className="fallback-card"><span>{card.name.slice(0, 1)}</span></div>}</div>;
}

function CardDetail({ card, saved, onSave, onClose, onCreateAlert }) {
  const [tab, setTab] = useState('resumo');
  const [target, setTarget] = useState(Math.floor(card.priceStats.fair * 0.9));
  const [condition, setCondition] = useState('NM');
  const [creating, setCreating] = useState(false);
  const [alertCreated, setAlertCreated] = useState(false);

  const create = async (event) => {
    event.preventDefault();
    setCreating(true);
    const success = await onCreateAlert({ cardId: card.id, targetPrice: target, condition });
    setCreating(false);
    if (success) setAlertCreated(true);
  };

  return <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={`Detalhes de ${card.name}`}>
    <section className="detail-modal">
      <button className="modal-close" onClick={onClose} aria-label="Fechar"><X /></button>
      <div className="detail-hero">
        <CardThumb card={card} />
        <div className="detail-summary"><div className="detail-labels"><span>{card.language}</span><span>{card.setCode}</span><span>{card.demand} procura</span></div><h2>{card.name}</h2><p>{card.number} · {card.set} · {card.year} · {card.rarity}</p><div className="detail-price"><span>Preço justo atual</span><strong>{formatMoney(card.marketSnapshot.medianSold)}</strong><em className={card.trend >= 0 ? 'trend-up' : 'trend-down'}>{card.trend >= 0 ? '+' : ''}{card.trend}% em 30 dias</em></div><div className="detail-actions"><button className={saved ? 'button button-saved' : 'button button-secondary'} onClick={onSave}><Heart size={18} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Na lista de desejos' : 'Salvar carta'}</button><button className="button button-primary" onClick={() => setTab('alerta')}><BellRing size={18} /> Criar alerta</button></div></div>
      </div>
      <div className="detail-tabs"><button className={tab === 'resumo' ? 'active' : ''} onClick={() => setTab('resumo')}>Visão geral</button><button className={tab === 'ofertas' ? 'active' : ''} onClick={() => setTab('ofertas')}>Ofertas ({card.offers.filter((offer) => !offer.sold).length})</button><button className={tab === 'alerta' ? 'active' : ''} onClick={() => setTab('alerta')}>Alerta</button></div>
      {tab === 'resumo' && <Overview card={card} />}
      {tab === 'ofertas' && <Offers offers={card.offers.filter((offer) => !offer.sold)} />}
      {tab === 'alerta' && <AlertForm target={target} onTarget={setTarget} condition={condition} onCondition={setCondition} onCreate={create} creating={creating} created={alertCreated} />}
    </section>
  </div>;
}

function Overview({ card }) {
  return <div className="overview-grid">
    <div className="chart-panel panel"><div className="chart-heading"><div><span className="section-kicker">Histórico consolidado</span><h3>Preço justo em 30 dias</h3></div><span className={card.trend >= 0 ? 'positive-pill' : 'negative-pill'}>{card.trend >= 0 ? '+' : ''}{card.trend}%</span></div><PriceChart history={card.history} /><div className="chart-axis"><span>{card.history[0].date.slice(5)}</span><span>{card.history[Math.floor(card.history.length / 2)].date.slice(5)}</span><span>{card.history.at(-1).date.slice(5)}</span></div></div>
    <div className="market-price-panel panel"><span className="section-kicker">Referência de valor</span><h3>Leitura de mercado</h3><div className="price-metric"><span>Menor oferta com frete</span><strong>{formatMoney(card.marketSnapshot.minListed)}</strong></div><div className="price-metric"><span>Mediana de vendas</span><strong>{formatMoney(card.marketSnapshot.medianSold)}</strong></div><div className="price-metric"><span>Vendas consideradas</span><strong>{card.marketSnapshot.saleCount}</strong></div><p className="method-note"><CircleHelp size={15} /> {card.marketSnapshot.methodology}</p></div>
    <div className="grade-panel panel"><div className="chart-heading"><div><span className="section-kicker">Condição e graduação</span><h3>Valores por estado</h3></div><Gauge size={20} /></div><div className="grade-list">{card.grades.map((grade) => <div key={grade.label}><span>{grade.label}</span><strong>{formatMoney(grade.price)}</strong></div>)}</div></div>
  </div>;
}

function PriceChart({ history }) {
  const width = 640; const height = 220; const padding = 18;
  const values = history.map((item) => item.price);
  const min = Math.min(...values) * 0.96; const max = Math.max(...values) * 1.04;
  const points = history.map((item, index) => {
    const x = padding + (index / (history.length - 1)) * (width - padding * 2);
    const y = height - padding - ((item.price - min) / (max - min)) * (height - padding * 2);
    return `${x},${y}`;
  }).join(' ');
  const fillPoints = `${padding},${height - padding} ${points} ${width - padding},${height - padding}`;
  return <svg className="price-chart" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" role="img" aria-label="Histórico de preço"><defs><linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="currentColor" stopOpacity="0.26" /><stop offset="100%" stopColor="currentColor" stopOpacity="0" /></linearGradient></defs><line x1="0" x2={width} y1="50" y2="50" stroke="currentColor" opacity="0.08" /><line x1="0" x2={width} y1="110" y2="110" stroke="currentColor" opacity="0.08" /><line x1="0" x2={width} y1="170" y2="170" stroke="currentColor" opacity="0.08" /><polygon points={fillPoints} fill="url(#chart-fill)" /><polyline points={points} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />{history.map((item, index) => { const [x, y] = points.split(' ')[index].split(','); return <circle key={item.date} cx={x} cy={y} r="4" fill="white" stroke="currentColor" strokeWidth="3" />; })}</svg>;
}

function Offers({ offers }) {
  return <div className="offers-panel"><div className="offers-intro"><span className="section-kicker">Comparador de marketplace</span><h3>Ofertas disponíveis</h3><p>Ordenadas pelo custo total: preço da carta + frete.</p></div><div className="offer-list">{[...offers].sort((a, b) => a.price + a.shipping - (b.price + b.shipping)).map((offer, index) => <article className="offer-row" key={offer.id}><div className="offer-rank">{String(index + 1).padStart(2, '0')}</div><div className="offer-main"><strong>{offer.marketplace}</strong><span>{offer.seller} {offer.verified && <ShieldCheck size={14} />}</span></div><div className="offer-meta"><span>{offer.condition}</span><small>{offer.stock} em estoque</small></div><div className="offer-value"><strong>{formatMoney(offer.price + offer.shipping)}</strong><span>{formatMoney(offer.price)} + {formatMoney(offer.shipping)} frete</span></div><button className="offer-button">Ver oferta <ArrowUpRight size={16} /></button></article>)}</div></div>;
}

function AlertForm({ target, onTarget, condition, onCondition, onCreate, creating, created }) {
  return <form className="alert-form" onSubmit={onCreate}><div className="alert-icon"><BellRing /></div><div><span className="section-kicker">Monitoramento de preço</span><h3>Avise-me quando aparecer uma boa oportunidade</h3><p>O alerta será disparado quando uma oferta dentro da condição escolhida alcançar ou ficar abaixo do seu valor-alvo.</p></div><div className="form-grid"><label>Preço-alvo<input type="number" min="1" value={target} onChange={(event) => onTarget(event.target.value)} required /></label><label>Condição<select value={condition} onChange={(event) => onCondition(event.target.value)}><option value="NM">Near Mint (NM)</option><option value="LP">Lightly Played (LP)</option><option value="PSA 9">PSA 9</option><option value="PSA 10">PSA 10</option></select></label></div><button className="button button-primary" disabled={creating || created}>{created ? <><CheckCircle2 size={18} /> Alerta criado</> : <><BellRing size={18} /> {creating ? 'Criando...' : 'Ativar alerta'}</>}</button><small className="form-disclaimer">Nesta demo, o alerta é salvo somente em memória. Em produção, conecte autenticação, banco de dados e serviço de e-mail/push.</small></form>;
}

function CollectionView({ cards, onOpenCard, wishlist, onToggle }) {
  return <section className="collection-view"><div className="section-heading"><div><div className="section-kicker">Sua pasta digital</div><h2>Minha lista de desejos</h2><p>Cartas salvas localmente neste navegador.</p></div><div className="collection-value"><span>Itens salvos</span><strong>{wishlist.length}</strong></div></div>{cards.length ? <div className="card-grid collection-grid">{cards.map((card) => <CardTile key={card.id} card={card} saved onSave={() => onToggle(card.id)} onOpen={() => onOpenCard(card.id)} />)}</div> : <div className="empty-collection panel"><Heart size={30} /><h3>Sua lista está vazia</h3><p>Ao encontrar uma carta interessante, use o coração para acompanhá-la aqui.</p></div>}</section>;
}

function ReferenceSection({ marketplaces }) {
  return <section id="como-funciona" className="reference-section"><div className="section-heading"><div><div className="section-kicker">Arquitetura de dados</div><h2>Comparação que respeita o contexto</h2><p>Preço, frete, condição, idioma, variante e graduação nunca devem ser misturados sem normalização.</p></div></div><div className="reference-grid"><article className="method-card"><BookOpen /><h3>Catálogo canônico</h3><p>Uma carta é identificada por nome, número, coleção, idioma, variante e raridade — não apenas pelo nome do Pokémon.</p></article><article className="method-card"><LineChart /><h3>Motor de preço justo</h3><p>Prioriza vendas concluídas e usa mediana com detecção de outliers. Listagens ativas ficam como referência de oportunidade.</p></article><article className="method-card"><BellRing /><h3>Monitoramento acionável</h3><p>Alertas por preço e condição, painel de coleção, tendência de 7/30 dias e comparação do custo total.</p></article></div><div className="source-table panel"><div className="source-title"><span className="section-kicker">Referências de produto</span><h3>Inspirações incorporadas ao conceito</h3></div>{marketplaces.map((marketplace) => <div className="source-row" key={marketplace.name}><strong>{marketplace.name}</strong><span>{marketplace.region}</span><span>{marketplace.model}</span><em>{marketplace.status}</em></div>)}</div></section>;
}

function Footer() { return <footer className="site-footer"><div className="brand"><span className="brand-mark"><LineChart size={18} /></span><span>Card<span>Pulse</span></span></div><p>Projeto demonstrativo para acompanhamento de cartas colecionáveis.</p><span>Node + Express · React + Vite · JavaScript · CSS</span></footer>; }

function Toast({ message, onClose }) { useEffect(() => { const timeout = setTimeout(onClose, 3800); return () => clearTimeout(timeout); }, [onClose]); return <div className="toast"><CheckCircle2 size={18} /><span>{message}</span><button onClick={onClose}><X size={16} /></button></div>; }
function SkeletonCards() { return Array.from({ length: 6 }, (_, index) => <div className="skeleton-card" key={index}><div /><span /><span /><span /></div>); }
function EmptyState({ onReset }) { return <div className="empty-state"><Search size={34} /><h3>Nenhuma carta encontrada</h3><p>Tente buscar pelo nome, número ou redefinir os filtros.</p><button className="button button-secondary" onClick={onReset}>Limpar filtros</button></div>; }

export default App;
