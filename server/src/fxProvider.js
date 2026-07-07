import { supportedCurrencies } from './data.js';

const FALLBACK_EUR_RATES = {
  EUR: 1,
  BRL: 6.18,
  USD: 1.08,
  JPY: 171.2,
  CNY: 7.82,
  THB: 38.35,
  TWD: 35.2,
  KRW: 1580,
  IDR: 17620
};

let cache = null;
const CACHE_TTL_MS = 15 * 60 * 1000;

function safeRates(rates = {}) {
  return supportedCurrencies.reduce((result, code) => ({
    ...result,
    [code]: Number(rates[code] || FALLBACK_EUR_RATES[code])
  }), { EUR: 1 });
}

export async function getLatestFxRates() {
  if (cache && Date.now() - cache.cachedAt < CACHE_TTL_MS) {
    return { ...cache, cached: true };
  }

  try {
    const symbols = supportedCurrencies.filter((currency) => currency !== 'EUR').join(',');
    const response = await fetch(`https://api.frankfurter.dev/v1/latest?base=EUR&symbols=${symbols}`, {
      signal: AbortSignal.timeout(4500),
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) throw new Error(`FX provider respondeu ${response.status}`);
    const payload = await response.json();
    const value = {
      base: 'EUR',
      rates: safeRates(payload.rates),
      date: payload.date || new Date().toISOString().slice(0, 10),
      provider: 'Frankfurter (fontes de bancos centrais)',
      mode: 'live',
      cachedAt: Date.now(),
      cached: false
    };
    cache = value;
    return value;
  } catch (error) {
    return {
      base: 'EUR',
      rates: FALLBACK_EUR_RATES,
      date: new Date().toISOString().slice(0, 10),
      provider: 'Taxa demonstrativa local',
      mode: 'fallback',
      note: 'Não foi possível consultar o provedor cambial agora. Valores demonstrativos foram aplicados.',
      cachedAt: Date.now(),
      cached: false
    };
  }
}
