/**
 * Ponto de extensão para catálogo oficial/de terceiros.
 * Em produção, sincronize cartas e coleções por uma API autorizada, por exemplo
 * Pokémon TCG API ou TCGdex, e armazene no seu banco antes de expor ao frontend.
 * Nunca use este módulo para burlar autenticação, rate limits ou termos de uso.
 */
export async function findCatalogCards(query, apiKey) {
  if (!apiKey) {
    return { source: 'seed', items: [], note: 'Configure POKEMON_TCG_API_KEY para ativar um catálogo externo autorizado.' };
  }

  // Exemplo intencionalmente não executado: deve ser adaptado à API escolhida,
  // às credenciais e à política de cache da aplicação.
  return { source: 'external-catalog', items: [], query };
}
