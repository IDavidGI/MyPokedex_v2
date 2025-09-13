<template>
    <div class="flex flex-col md:flex-row min-h-screen bg-gray-50 font-sans mx-auto">
        <!-- Pokedex menu -->
        <aside v-if="!showDetailsPage || windowWidth >= 768"
            class="w-full md:w-1/3 h-[100vh] md:h-full bg-gradient-to-b from-white to-gray-100 px-4 md:px-6 pt-4 md:pt-6 shadow-lg flex flex-col md:overflow-y-auto md:max-h-screen md:static md:z-auto fixed top-0 left-0 z-10">
            <div id="filter-buttons" class="flex justify-end mb-4 space-x-2 items-center w-1/5 ml-auto">
                <button class="w-8 h-8" src="/filter.png" alt="Filter">
                    <img src="/filter.png" alt="Filter">
                </button>
                <div class="relative">
                    <button class="w-8 h-8" @click="showSortMenu = !showSortMenu" src="/sorting.png" alt="Sorting">
                        <img src="/sorting.png" alt="Sorting">
                    </button>
                    <div v-if="showSortMenu" class="absolute right-0 mt-2 w-48 bg-white rounded shadow-lg z-50">
                        <button class="block w-full text-left px-4 py-2 hover:bg-gray-100"
                            @click="setSort('alphaAsc')">Aflabetisch A-Z</button>
                        <button class="block w-full text-left px-4 py-2 hover:bg-gray-100"
                            @click="setSort('alphaDesc')">Aflabetisch Z-A</button>
                        <button class="block w-full text-left px-4 py-2 hover:bg-gray-100"
                            @click="setSort('numAsc')">Numeriek oplopend</button>
                        <button class="block w-full text-left px-4 py-2 hover:bg-gray-100"
                            @click="setSort('numDesc')">Numeriek aflopend</button>
                    </div>
                </div>
            </div>
            <h1 class="text-4xl md:text-3xl font-bold mb-4">Pokédex</h1>
            <input v-model="search" type="text" placeholder="&#x1F50D; Pokemon zoeken"
                class="mb-4 p-3 rounded w-full bg-gray-100 text-base md:text-lg" />
            <PokedexMenuButtons :favorites="favorites" @open-favorites="goToFavoritesPage" />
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

        <!-- Mobile Favorites Page Overlay -->
        <div v-if="showFavoritesPage && windowWidth < 768"
            class="fixed inset-0 z-50 bg-gradient-to-r from-teal-400 to-cyan-400 flex flex-col">
            <div class="sticky top-0 left-0 w-full flex flex-col items-start px-4 py-2 z-50 bg-opacity-90"
                style="background: linear-gradient(to right, #2dd4bf, #22d3ee);">
                <button @click="goToFavoritesPage(false)" class="flex items-center">
                    <span class="font-bold text-2xl text-white">&lt; </span>
                    <span class="font-light text-lg ml-2 text-white">Terug</span>
                </button>
                <h1 class="text-3xl font-bold text-white mt-2">Favorieten</h1>
            </div>
            <div class="flex-1 overflow-y-auto p-3">
                <FavoritesPage :favorites="favorites" :pokemonList="pokemonList" />
            </div>
        </div>

        <!-- Favorites panel for desktop/tablet -->
        <aside v-if="showFavoritesPage && windowWidth >= 768"
            class="fixed top-0 right-0 h-full w-2/3 bg-gradient-to-b from-teal-400 to-cyan-400 shadow-xl z-40 flex flex-col">
            <div class="px-6 pt-6 pb-2 flex items-center justify-between">
                <h1 class="text-3xl font-bold text-white">Favorieten</h1>
            </div>
            <div class="flex-1 overflow-y-auto p-4 w-1/2">
                <FavoritesPage :favorites="favorites" :pokemonList="pokemonList" @select="getPokemonDetails" />
            </div>
        </aside>

        <!-- Pokémon Details -->
        <main v-if="selectedPokemon && (showDetailsPage || windowWidth >= 768)"
            :class="['w-full md:w-2/3 h-auto md:min-h-screen flex flex-col justify-between p-4 md:p-6', `type-${selectedPokemon?.types[0].type.name}`]">
            <PokemonDetailsSection :selectedPokemon="selectedPokemon" :detailsLoading="detailsLoading"
                :showDetailsPage="showDetailsPage" :windowWidth="windowWidth" :isFavorite="isFavorite()"
                @close-details="showDetailsPage = false" @toggle-favorite="toggleFavorite" />
        </main>


    </div>
</template>

<script setup lang="ts">
const showSortMenu = ref(false);
const sortType = ref<'alphaAsc' | 'alphaDesc' | 'numAsc' | 'numDesc'>('numAsc');

function setSort(type: 'alphaAsc' | 'alphaDesc' | 'numAsc' | 'numDesc') {
    sortType.value = type;
    showSortMenu.value = false;
}
import PokemonDetailsSection from './PokemonDetailsSection.vue';
import PokemonList from './PokemonList.vue';
import PokedexMenuButtons from './PokedexMenuButtons.vue';
import FavoritesPage from './FavoritesPage.vue';

import { ref, onMounted, onUnmounted, watch, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { usePokemonList } from '../composables/usePokemonList';
import { usePokemonDetails } from '../composables/usePokemonDetails';
import { usePokemonListFilter } from '../composables/usePokemonListFilter';

const route = useRoute();
const router = useRouter();
const search = ref('');

const showFavoritesPage = ref(false);
const FAVORITES_KEY = 'pokedex_favorites';
const favorites = ref<number[]>([]); // store favorite Pokémon ids

// Load favorites from localStorage on mount
onMounted(() => {
    const stored = localStorage.getItem(FAVORITES_KEY);
    if (stored) {
        try {
            favorites.value = JSON.parse(stored);
        } catch { }
    }
    window.addEventListener('resize', handleResize);
    fetchPokemonList();
    if (route.params.id) {
        getPokemonDetails(Number(route.params.id));
    }
});

// Save favorites to localStorage whenever they change
watch(favorites, (newFavs) => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavs));
}, { deep: true });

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
const filteredPokemonList = computed(() => {
    let list = usePokemonListFilter(pokemonList, search).value;
    if (sortType.value === 'alphaAsc') {
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortType.value === 'alphaDesc') {
        list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortType.value === 'numAsc') {
        list = [...list].sort((a, b) => a.id - b.id);
    } else if (sortType.value === 'numDesc') {
        list = [...list].sort((a, b) => b.id - a.id);
    }
    return list;
});

const selectedPokemon = ref<any | null>(null);

async function getPokemonDetails(id: number) {
    try {
        await fetchPokemonDetails(id);
        selectedPokemon.value = details.value;
        if (windowWidth.value < 768) {
            showDetailsPage.value = true;
        } else {
            showFavoritesPage.value = false;
        }
        //update the route for selected pokemon
        if (route.params.id !== String(id)) {
            router.push({ name: 'PokemonDetails', params: { id } });
        }
    } catch (err) {
        selectedPokemon.value = null;
    }
}

//watch for route changes to update selected Pokémon
watch(() => route.params.id, (newId) => {
    if (newId) {
        getPokemonDetails(Number(newId));
    } else {
        selectedPokemon.value = null;
    }
});


function goToFavoritesPage(val?: boolean) {
    if (val === false) {
        showFavoritesPage.value = false;
        router.push({ path: '/' });
    } else {
        showFavoritesPage.value = true;
        router.push({ name: 'Favorites' });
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
