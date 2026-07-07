const request = async (path, options = {}) => {
  const response = await fetch(path, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Não foi possível carregar os dados.');
  return data;
};

export const api = {
  dashboard: () => request('/api/dashboard'),
  cards: (params = {}) => request(`/api/cards?${new URLSearchParams(params).toString()}`),
  card: (id) => request(`/api/cards/${id}`),
  marketplaces: () => request('/api/marketplaces'),
  createAlert: (payload) => request('/api/alerts', { method: 'POST', body: JSON.stringify(payload) })
};
