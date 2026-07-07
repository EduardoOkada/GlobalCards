const request = async (path, options = {}) => {
  const response = await fetch(path, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Não foi possível concluir a solicitação.');
  return data;
};

const params = (filters = {}) => {
  const search = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') search.set(key, value);
  });
  return search.toString();
};

export const api = {
  dashboard: () => request('/api/dashboard'),
  cards: (filters) => request(`/api/cards?${params(filters)}`),
  card: (id) => request(`/api/cards/${id}`),
  filters: () => request('/api/filters'),
  fx: () => request('/api/fx'),
  marketplaces: () => request('/api/marketplaces'),
  createAlert: (payload) => request('/api/alerts', { method: 'POST', body: JSON.stringify(payload) })
};
