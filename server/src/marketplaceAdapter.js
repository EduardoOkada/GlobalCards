/**
 * Contrato de integração de marketplace.
 *
 * Cada parceiro deve ter um adaptador próprio, mediante API, feed, CSV autorizado
 * ou parceria comercial. A normalização retorna preços de oferta e/ou venda
 * com moeda, condição e data de coleta explícitas.
 */
export function normalizeOffer(raw, marketplace) {
  return {
    marketplace,
    externalId: raw.id,
    title: raw.title,
    cardReference: raw.cardReference,
    condition: raw.condition || 'Unknown',
    price: Number(raw.price),
    shipping: Number(raw.shipping || 0),
    currency: raw.currency || 'BRL',
    status: raw.status || 'active',
    capturedAt: new Date().toISOString(),
    url: raw.url
  };
}
