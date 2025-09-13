<template>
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
            <button @click="$emit('close-details')" class="rounded-full text-white flex items-center">
                <span class="font-bold text-2xl">&lt; </span>
                <span class="font-light text-lg ml-2">Terug</span>
            </button>
            <button @click="$emit('toggle-favorite')" aria-label="Toggle favorite"
                class="w-10 h-10 flex items-center justify-center">
                <img v-if="!isFavorite" src="/heart_outline.png" alt="Favorite outline" class="w-8 h-8" />
                <img v-else src="/heart_fill.png" alt="Favorite filled" class="w-10 h-10" />
            </button>
        </div>
        <!-- Desktop favorite button -->
        <div v-else class="absolute top-4 right-4 p-5 z-10">
            <button @click="$emit('toggle-favorite')" aria-label="Toggle favorite"
                class="w-10 h-10 flex items-center justify-center transition-transform duration-150 hover:scale-105">
                <img v-if="!isFavorite" src="/heart_outline.png" alt="Favorite outline" class="w-8 h-8" />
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
</template>

<script setup lang="ts">
import PokemonInfo from './PokemonInfo.vue';
import PokemonImages from './PokemonImages.vue';
import PokemonStats from './PokemonStats.vue';
import PokemonMoveset from './PokemonMoveset.vue';
import PokemonEvolution from './PokemonEvolution.vue';

const props = defineProps<{
    selectedPokemon: any,
    detailsLoading: boolean,
    showDetailsPage: boolean,
    windowWidth: number,
    isFavorite: boolean
}>();
</script>
