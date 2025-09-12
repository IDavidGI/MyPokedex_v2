<template>
    <div class="flex flex-col md:flex-row min-h-screen bg-gray-50 font-sans mx-auto">
        <!-- Pokedex menu -->
        <aside v-if="!showDetailsPage || windowWidth >= 768"
            class="w-full md:w-1/3 h-auto md:h-full bg-gradient-to-b from-white to-gray-100 px-4 md:px-6 pt-4 md:pt-6 shadow-lg flex flex-col md:overflow-y-auto md:max-h-screen">
            <div id="filter-buttons" class="flex justify-end mb-4 space-x-2 items-center w-1/5 ml-auto">
                <button class="w-8 h-8" src="/filter.png" alt="Filter">
                    <img src="/filter.png" alt="Filter">
                </button>
                <button class="w-8 h-8" src="/sorting.png" alt="Sorting">
                    <img src="/sorting.png" alt="Sorting">
                </button>
            </div>
            <h1 class="text-4xl md:text-3xl font-bold mb-4">Pokédex</h1>
            <input v-model="search" type="text" placeholder="&#x1F50D; Pokemon zoeken"
                class="mb-4 p-3 rounded w-full bg-gray-100 text-base md:text-lg" />
            <div>
                <div class="flex flex-row gap-2 mb-4">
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
            <div v-if="loading" class="flex items-center justify-center mt-40 h-full">
                <svg class="animate-spin h-8 w-8 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none"
                    viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                </svg>
            </div>
            <!-- Pokémon List -->
            <div class="overflow-y-auto h-[calc(100vh-260px)] md:h-[calc(100vh-220px)]">
                <PokemonList :pokemonList="filteredPokemonList" @select="getPokemonDetails" />
            </div>
        </aside>

        <!-- Pokémon Details -->
        <main v-if="selectedPokemon && (showDetailsPage || windowWidth >= 768)"
            :class="['w-full md:w-2/3 h-auto md:min-h-screen flex flex-col justify-between p-4 md:p-6', `type-${selectedPokemon?.types[0].type.name}`]">
            <div v-if="showDetailsPage && windowWidth < 768" @click="showDetailsPage = false"
                class="fixed top-0 left-0 w-full backdrop-blur-md z-20">
                <button class="rounded-full text-white px-4 py-2 flex items-center">
                    <span class="font-bold text-2xl">&lt; </span>
                    <span class="font-light text-lg ml-2">Terug</span>
                </button>
            </div>
            <!-- Loading icon -->
            <div v-if="detailsLoading" class="flex items-center justify-center h-full">
                <svg class="animate-spin h-8 w-8 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none"
                    viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                </svg>
            </div>
            <div v-else-if="selectedPokemon" class="w-full h-full flex flex-col md:flex-row gap-4">
                <!-- Info left-->
                <div class="w-full md:w-1/2 p-0 md:p-5 mt-10 flex flex-col justify-end">
                    <h1 class="mb-8 text-left text-4xl text-white font-semibold">{{
                        selectedPokemon.name.charAt(0).toUpperCase() +
                        selectedPokemon.name.slice(1) }}</h1>
                    <PokemonImages :pokemon="selectedPokemon" />
                    <PokemonInfo :pokemon="selectedPokemon" />
                </div>
                <!-- Info right-->
                <div class="w-full md:w-1/2 p-0 md:p-5 flex flex-col justify-end">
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

import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { usePokemonList } from '../composables/usePokemonList';
import { usePokemonDetails } from '../composables/usePokemonDetails';

const { pokemonList, loading, fetchPokemonList } = usePokemonList();
const { details, fetchPokemonDetails, loading: detailsLoading } = usePokemonDetails();
const selectedPokemon = ref<any | null>(null);
const route = useRoute();
const router = useRouter();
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
        if (windowWidth.value < 768) {
            showDetailsPage.value = true;
        }
        //update the route for selected pokemon
        if (route.params.id !== String(id)) {
            router.push({ name: 'PokemonDetails', params: { id } });
        }
    } catch (err) {
        selectedPokemon.value = null;
    }
}

const showDetailsPage = ref(false);
const windowWidth = ref(window.innerWidth);

function handleResize() {
    windowWidth.value = window.innerWidth;
}
onMounted(() => {
    window.addEventListener('resize', handleResize);
    fetchPokemonList();
    // If route has an id param, fetch that Pokémon
    if (route.params.id) {
        getPokemonDetails(Number(route.params.id));
    }
});
// Watch for route changes to update selected Pokémon
watch(() => route.params.id, (newId) => {
    if (newId) {
        getPokemonDetails(Number(newId));
    } else {
        selectedPokemon.value = null;
    }
});
onUnmounted(() => {
    window.removeEventListener('resize', handleResize);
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
