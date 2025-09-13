<template>
    <div class="overflow-auto pb-0">
        <PokemonList :pokemonList="favoritePokemonList" />
    </div>
</template>

<script setup lang="ts">

import { computed } from 'vue';
import PokemonList from './PokemonList.vue';
const props = defineProps<{ favorites: number[], pokemonList: any[] }>();

const favoritePokemonList = computed(() => {
    return props.pokemonList.filter(pokemon => props.favorites.includes(pokemon.id));
});
</script>
