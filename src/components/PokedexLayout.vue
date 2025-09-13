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
            <PokedexMenuButtons :favorites="favorites" />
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
            <!-- Loading icon -->
            <div v-if="detailsLoading" class="flex items-center justify-center h-full">
                <svg class="animate-spin h-8 w-8 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none"
                    viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                </svg>
            </div>
            <div v-else-if="selectedPokemon" class="w-full h-full flex flex-col md:flex-row gap-4">
                <!-- Mobile header -->
                <div v-if="showDetailsPage && windowWidth < 768"
                    :class="['fixed top-0 left-0 w-full flex justify-between items-center opacity-90 z-20 px-4 py-2', `type-${selectedPokemon?.types[0].type.name}`]">
                    <button @click="showDetailsPage = false" class="rounded-full text-white flex items-center">
                        <span class="font-bold text-2xl">&lt; </span>
                        <span class="font-light text-lg ml-2">Terug</span>
                    </button>
                    <button @click="toggleFavorite" aria-label="Toggle favorite"
                        class="w-10 h-10 flex items-center justify-center">
                        <img v-if="!isFavorite()" src="/heart_outline.png" alt="Favorite outline" class="w-8 h-8" />
                        <img v-else src="/heart_fill.png" alt="Favorite filled" class="w-10 h-10" />
                    </button>
                </div>
                <!-- Desktop favorite button -->
                <div v-else class="absolute top-4 right-4 p-5 z-10">
                    <button @click="toggleFavorite" aria-label="Toggle favorite"
                        class="w-10 h-10 flex items-center justify-center transition-transform duration-150 hover:scale-105">
                        <img v-if="!isFavorite()" src="/heart_outline.png" alt="Favorite outline" class="w-8 h-8" />
                        <img v-else src="/heart_fill.png" alt="Favorite filled" class="w-10 h-10" />
                    </button>
                </div>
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
import PokedexMenuButtons from './PokedexMenuButtons.vue';

import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { usePokemonList } from '../composables/usePokemonList';
import { usePokemonDetails } from '../composables/usePokemonDetails';
import { usePokemonListFilter } from '../composables/usePokemonListFilter';

const route = useRoute();
const router = useRouter();
const search = ref('');

const favorites = ref<number[]>([]); // store favorite Pokémon ids

function toggleFavorite() {
    if (!selectedPokemon.value) return;
    const id = selectedPokemon.value.id;
    if (favorites.value.includes(id)) {
        favorites.value = favorites.value.filter(favId => favId !== id);
    } else {
        favorites.value.push(id);
    }
    console.log('Favorites:', favorites.value);
}

function isFavorite() {
    return selectedPokemon.value && favorites.value.includes(selectedPokemon.value.id);
}

const { pokemonList, loading, fetchPokemonList } = usePokemonList();
const { details, fetchPokemonDetails, loading: detailsLoading } = usePokemonDetails();
const filteredPokemonList = usePokemonListFilter(pokemonList, search);
const selectedPokemon = ref<any | null>(null);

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
    //if route has an id param, fetch that Pokémon
    if (route.params.id) {
        getPokemonDetails(Number(route.params.id));
    }
});
//watch for route changes to update selected Pokémon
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
