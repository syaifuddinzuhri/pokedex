export interface PokemonResult {
  id: number
  name: string
  image: string | null
  types: string[]
  weight: number
  height: number
  abilities: string[]
  moves: string[]
}

export interface PokeAPIListResponse {
  count: number
  next: string | null
  previous: string | null
  results: { name: string; url: string }[]
}

export interface PokeAPIDetail {
  id: number
  name: string
  sprites: {
    other: {
      dream_world: { front_default: string | null }
      'official-artwork': { front_default: string | null }
    }
  }
  types: { type: { name: string } }[]
  weight: number
  height: number
  abilities: { ability: { name: string } }[]
  moves: { move: { name: string } }[]
}
