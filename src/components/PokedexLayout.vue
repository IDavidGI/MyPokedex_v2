<template>
    <div class="flex h-screen bg-gray-50 font-sans mx-auto">
        <!-- Pokedex menu -->
        <aside class="w-1/3 h-full bg-gradient-to-b from-white to-gray-100 pr-6 pl-6 pt-6 shadow-lg flex flex-col">
            <div id="filter-buttons" class="flex justify-end mb-4 space-x-2 items-center w-1/5 ml-auto">
                <button class="w-8 h-8" src="/filter.png" alt="Filter">
                    <img src="/filter.png" alt="Filter">
                </button>
                <button class="w-8 h-8" src="/sorting.png" alt="Sorting">
                    <img src="/sorting.png" alt="Sorting">
                </button>
            </div>
            <h1 class="text-3xl font-bold mb-4">Pokedex</h1>
            <input v-model="search" type="text" placeholder="&#x1F50D; Pokemon zoeken"
                class="mb-4 p-2 rounded w-full bg-gray-100" />
            <div>
                <div class="flex space-x-2 mb-4">
                    <button id="my-team"
                        class="relative border bg-gradient-to-l from-purple-300 to-purple-500 text-white p-3 rounded-xl flex-1 text-center h-30 transition-transform duration-150 hover:scale-101 text-xl font-semibold overflow-hidden flex flex-row items-center justify-start">
                        Mijn team
                        <img src="/pokeball-silhouette.png" alt="Pokemon Silhouette"
                            class="absolute left-7/12 top-0/2 w-30 h-30 object-contain opacity-20 pointer-events-none ml-2" />
                    </button>
                    <button id="favorites"
                        class="relative border bg-gradient-to-l from-teal-200 to-teal-400 text-white p-3 rounded-xl flex-1 text-center h-30 transition-transform duration-150 hover:scale-101 text-xl font-semibold overflow-hidden flex flex-row items-center justify-start">
                        Favorieten
                        <img src="/pokeball-silhouette.png" alt="Pokemon Silhouette"
                            class="absolute left-7/12 top-0/2 w-30 h-30 object-contain opacity-20 pointer-events-none ml-2" />
                    </button>
                </div>
            </div>
            <!-- Loading icon -->
            <div v-if="loading" class="flex items-center justify-center h-full">
                <svg class="animate-spin h-8 w-8 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none"
                    viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                </svg>
            </div>
            <!-- Pokémon List -->
            <PokemonList v-else :pokemonList="filteredPokemonList" @select="getPokemonDetails"
                class="overflow-y-scroll" />
        </aside>

        <!-- Pokémon Details -->
        <main :class="['w-2/3 h-full p-6', `type-${selectedPokemon?.types[0].type.name}`]">
            <!-- Loading icon -->
            <div v-if="detailsLoading" class="flex items-center justify-center h-full">
                <svg class="animate-spin h-8 w-8 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none"
                    viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                </svg>
            </div>
            <div v-else-if="selectedPokemon" class="w-full h-full relative">
                <!-- Info left-->
                <div class="absolute bottom-0 w-1/2 p-5">
                    <h1 class="mb-8 text-left text-4xl text-white font-semibold">{{
                        selectedPokemon.name.charAt(0).toUpperCase() +
                        selectedPokemon.name.slice(1) }}</h1>
                    <PokemonImages :pokemon="selectedPokemon" />
                    <PokemonInfo :pokemon="selectedPokemon" />
                </div>
                <!-- Info right-->
                <div class="absolute right-0 w-1/2 bottom-0 p-5">
                    <PokemonStats :pokemon="selectedPokemon" />
                    <PokemonMoveset :moves="selectedPokemon.moves" />
                    <PokemonEvolution :evolution="selectedPokemon.evolution" :pokemon="selectedPokemon" />
                </div>
            </div>
            <div v-else class="text-gray-400 text-xl">Selecteer een Pokémon uit de lijst</div>
        </main>
    </div>
</template>

<script setup lang="ts">
import PokemonList from './PokemonList.vue';
import PokemonInfo from './PokemonInfo.vue';
import PokemonImages from './PokemonImages.vue';
import PokemonStats from './PokemonStats.vue';
import PokemonMoveset from './PokemonMoveset.vue';
import PokemonEvolution from './PokemonEvolution.vue';

import { ref, computed, onMounted } from 'vue';
import { usePokemonList } from '../composables/usePokemonList';
import { usePokemonDetails } from '../composables/usePokemonDetails';

const { pokemonList, loading, fetchPokemonList } = usePokemonList();
const { details, fetchPokemonDetails, loading: detailsLoading } = usePokemonDetails();
const selectedPokemon = ref<any | null>(null);
const search = ref('');

const filteredPokemonList = computed(() => {
    if (!search.value) return pokemonList.value;
    const term = search.value.toLowerCase();
    return pokemonList.value.filter(pokemon => {
        const nameMatch = pokemon.name.toLowerCase().includes(term);
        const numberMatch = pokemon.id?.toString().padStart(3, '0').includes(term) || pokemon.id?.toString().includes(term);
        return nameMatch || numberMatch;
    });
});

async function getPokemonDetails(id: number) {
    try {
        await fetchPokemonDetails(id);
        selectedPokemon.value = details.value;
        console.log(details.value);
    } catch (err) {
        selectedPokemon.value = null;
    }
}

onMounted(() => {
    fetchPokemonList();
});
</script>

<style scoped>
::-webkit-scrollbar {
    width: 0px;
    background: #f3f3f3;
}

::-webkit-scrollbar-thumb {
    background: #e2e2e2;
    border-radius: 4px;
}
</style>
