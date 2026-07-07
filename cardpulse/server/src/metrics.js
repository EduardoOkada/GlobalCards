export const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? Number(((sorted[middle - 1] + sorted[middle]) / 2).toFixed(2))
    : sorted[middle];
};

const quartile = (values, q) => {
  const sorted = [...values].sort((a, b) => a - b);
  const position = (sorted.length - 1) * q;
  const base = Math.floor(position);
  const rest = position - base;
  return sorted[base + 1] !== undefined
    ? sorted[base] + rest * (sorted[base + 1] - sorted[base])
    : sorted[base];
};

export const removeOutliers = (values) => {
  if (values.length < 4) return values;
  const q1 = quartile(values, 0.25);
  const q3 = quartile(values, 0.75);
  const iqr = q3 - q1;
  const min = q1 - iqr * 1.5;
  const max = q3 + iqr * 1.5;
  return values.filter((value) => value >= min && value <= max);
};

export const marketSnapshot = (card) => {
  const cleanSales = removeOutliers(card.sales);
  const activeOffers = card.offers.filter((offer) => !offer.sold);
  const offerTotals = activeOffers.map((offer) => offer.price + offer.shipping);
  const fair = median(cleanSales);

  return {
    minListed: Math.min(...offerTotals),
    medianSold: fair,
    averageSold: Number((cleanSales.reduce((total, value) => total + value, 0) / cleanSales.length).toFixed(2)),
    saleCount: cleanSales.length,
    outliersIgnored: card.sales.length - cleanSales.length,
    methodology: 'Preço justo = mediana de vendas concluídas após remoção de outliers por IQR. Listagens ativas servem para comparação, não para definir o valor justo.'
  };
};
