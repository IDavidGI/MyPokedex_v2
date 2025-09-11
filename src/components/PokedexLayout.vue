<template>
    <div class="flex h-screen bg-gray-50 font-sans">
        <!-- Pokemon list -->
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
                        class="relative border bg-gradient-to-l from-purple-600 to-purple-800 text-white p-3 rounded-xl flex-1 text-center h-30 transition-transform duration-150 hover:scale-101 text-xl font-semibold overflow-hidden flex flex-row items-center justify-start">
                        Mijn team
                        <img src="/pokeball-silhouette.png" alt="Pokemon Silhouette"
                            class="absolute left-7/12 top-0/2 w-30 h-30 object-contain opacity-20 pointer-events-none ml-2" />
                    </button>
                    <button id="favorites"
                        class="relative border bg-gradient-to-l from-cyan-600 to-cyan-400 text-white p-3 rounded-xl flex-1 text-center h-30 transition-transform duration-150 hover:scale-101 text-xl font-semibold overflow-hidden flex flex-row items-center justify-start">
                        Favorieten
                        <img src="/pokeball-silhouette.png" alt="Pokemon Silhouette"
                            class="absolute left-7/12 top-0/2 w-30 h-30 object-contain opacity-20 pointer-events-none ml-2" />
                    </button>
                </div>
            </div>
            <PokemonList class="overflow-y-scroll" />
        </aside>

        <!-- Pokémon Details -->
        <main class="w-2/3 h-full flex flex-col items-center justify-center p-6">
        </main>
    </div>
</template>

<script setup lang="ts">
import PokemonList from './PokemonList.vue';
import { ref, computed, onMounted } from 'vue';
import { usePokemonList } from '../composables/usePokemonList';

const { pokemonList, fetchPokemonList } = usePokemonList();
const selectedPokemon = ref<any | null>(null);
const search = ref('');

const filteredPokemonList = computed(() => {
    if (!search.value) return pokemonList.value;
    return pokemonList.value.filter(pokemon =>
        pokemon.name.toLowerCase().includes(search.value.toLowerCase())
    );
});

function selectPokemon(pokemon: any) {
    selectedPokemon.value = pokemon;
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

main {
    background-color: #84eeab !important;
}
</style>
