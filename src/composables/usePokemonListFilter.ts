import { computed } from 'vue'

export function usePokemonListFilter(pokemonList: any, search: any) {
  return computed(() => {
    if (!search.value) return pokemonList.value
    const term = search.value.toLowerCase()
    return pokemonList.value.filter((pokemon: any) => {
      const nameMatch = pokemon.name.toLowerCase().includes(term)
      const numberMatch =
        pokemon.id?.toString().padStart(3, '0').includes(term) ||
        pokemon.id?.toString().includes(term)
      return nameMatch || numberMatch
    })
  })
}
