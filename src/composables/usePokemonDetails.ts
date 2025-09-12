import { ref } from 'vue'

export function usePokemonDetails() {
  const details = ref<any | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchPokemonDetails(id: number) {
    loading.value = true
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      if (!response.ok) throw new Error('Failed to fetch Pokémon details')
      details.value = await response.json()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unknown error'
    } finally {
      loading.value = false
    }
  }

  return {
    details,
    loading,
    fetchPokemonDetails,
  }
}
