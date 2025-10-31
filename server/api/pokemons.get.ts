import { MAX_POKEMONS } from './../../app/constans/pokemons';
import { PokeAPIListResponse, PokemonResult, PokeAPIDetail } from '@/types/pokemons';

export default defineEventHandler(async (event) => {
  const baseUrl = process.env.NUXT_PUBLIC_API_BASEURL;

  const query = getQuery(event)
  const page = parseInt(query.page as string) || 1
  const perPage = parseInt(query.perPage as string) || 10

  const offset = (page - 1) * perPage
  if (offset >= MAX_POKEMONS) return { pokemons: [] }

  const res = await $fetch<PokeAPIListResponse>(
    `${baseUrl}/api/v2/pokemon?limit=${perPage}&offset=${offset}`
  )

  const results = res.results.slice(0, Math.min(perPage, MAX_POKEMONS - offset))

  const pokemonsResult: PokemonResult[] = await Promise.all(
    results.map(async (p) => {
      const detail = await $fetch<PokeAPIDetail>(p.url)
      return {
        id: detail.id,
        name: detail.name.charAt(0).toUpperCase() + detail.name.slice(1),
        image:
          detail.sprites.other.dream_world.front_default ||
          detail.sprites.other['official-artwork'].front_default,
        types: detail.types.map(t => t.type.name),
        weight: detail.weight,
        height: detail.height,
        abilities: detail.abilities.map(a => a.ability.name),
        moves: detail.moves.map(m => m.move.name)
      }
    })
  )

  return { pokemons: pokemonsResult }
})