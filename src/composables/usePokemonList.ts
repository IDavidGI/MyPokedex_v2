import { ref } from 'vue'

export interface PokemonListItem {
  id: number
  name: string
  image: string
  types: string[]
}

const API_URL = 'https://stoplight.io/mocks/appwise-be/pokemon/57519009/pokemon'

export function usePokemonList() {
  const pokemonList = ref<PokemonListItem[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchPokemonList() {
    loading.value = true
    try {
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('Failed to fetch Pokémon list')
      const data = await response.json()
      pokemonList.value = data.map((pokemon: any) => ({
        ...pokemon, //this copies all properties from the original object
        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`,
        types: pokemon.types ? pokemon.types.map((t: any) => t.type.name) : [],
      }))
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unknown error'
    } finally {
      loading.value = false
    }
  }

  return {
    pokemonList,
    loading,
    fetchPokemonList,
  }
}
