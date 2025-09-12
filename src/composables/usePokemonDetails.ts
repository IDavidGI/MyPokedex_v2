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
      const data = await response.json()

      //Get first 4 moves for the Pokémon
      const movesArr = data.moves || []
      data.moves = movesArr.slice(0, 4).map((m: any) => {
        const level = m.version_group_details?.[0]?.level_learned_at ?? 1
        return {
          name: m.move.name.replace(/-/g, ' '),
          level,
        }
      })

      //Get species name for gender lookup and category
      const speciesName = data.species?.name
      if (speciesName) {
        await fetchSpeciesDetails(speciesName, data)
        data.gender = await fetchGender(speciesName)
      }
      details.value = data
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

//Fetch species details for category and description
async function fetchSpeciesDetails(speciesName: string, data: any) {
  const speciesRes = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${speciesName}`)
  if (speciesRes.ok) {
    const speciesData = await speciesRes.json()
    const genusObj = speciesData.genera.find((g: any) => g.language.name === 'en')
    if (genusObj && genusObj.genus.endsWith(' Pokémon')) {
      genusObj.genus = genusObj.genus.replace(/ Pokémon$/, '')
    }
    data.category = genusObj ? genusObj.genus : ''
    const flavorObj = speciesData.flavor_text_entries.find((f: any) => f.language.name == 'en')
    data.description = flavorObj ? flavorObj.flavor_text.replace(/\f|\n/g, ' ') : ''

    // Fetch evolution chain
    if (speciesData.evolution_chain?.url) {
      const evoRes = await fetch(speciesData.evolution_chain.url)
      if (evoRes.ok) {
        const evoData = await evoRes.json()
        data.evolution = await parseEvolutionChain(evoData.chain)
        console.log('Evolution chain:', data.evolution)
      }
    }
  }

  // Helper to parse evolution chain recursively
  // Fetch id and types for each stage
  async function parseEvolutionChain(chain: any) {
    const evoArr = []
    let current = chain
    while (current) {
      // Get id from species url
      const idMatch = current.species.url.match(/\/pokemon-species\/(\d+)\//)
      const id = idMatch ? Number(idMatch[1]) : null
      // Fetch types from pokemon endpoint
      let types: string[] = []
      if (id) {
        try {
          const pokeRes = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
          if (pokeRes.ok) {
            const pokeData = await pokeRes.json()
            types = pokeData.types.map((t: any) => t.type.name)
          }
        } catch {}
      }
      evoArr.push({
        name: current.species.name,
        url: current.species.url,
        id,
        types,
        evolves_to: current.evolves_to,
      })
      if (current.evolves_to && current.evolves_to.length > 0) {
        current = current.evolves_to[0]
      } else {
        current = null
      }
    }
    return evoArr
  }
}

//Fetch gender for a species
async function fetchGender(speciesName: string): Promise<string> {
  const genderChecks = [
    { url: 'https://pokeapi.co/api/v2/gender/male/', label: '♂' },
    { url: 'https://pokeapi.co/api/v2/gender/female/', label: '♀' },
    { url: 'https://pokeapi.co/api/v2/gender/genderless/', label: 'Genderless' },
  ]
  let foundGenders: string[] = []
  for (const check of genderChecks) {
    const res = await fetch(check.url)
    if (res.ok) {
      const genderData = await res.json()
      const found = genderData.pokemon_species_details.some(
        (d: any) => d.pokemon_species.name === speciesName,
      )
      if (found) foundGenders.push(check.label)
    }
  }
  return foundGenders.length ? foundGenders.join(' ') : 'Unknown'
}
