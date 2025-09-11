<template>
    <div class="p-4">
        <h1 class="text-2xl font-bold mb-4">Pokédex</h1>
        <button @click="fetchPokemonList" class="mb-4 px-4 py-2 bg-blue-500 text-white rounded">
            Reload
        </button>
        <ul class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <li v-for="pokemon in pokemonList" :key="pokemon.id"
                class="bg-white rounded shadow p-4 flex flex-col items-center">
                <img :src="pokemon.image" :alt="pokemon.name" class="w-24 h-24 object-contain mb-2" />
                <span class="font-semibold">{{ pokemon.name }}</span>
                <span class="text-xs text-gray-400">ID: {{ pokemon.id }}</span>
            </li>
        </ul>
    </div>
</template>

<script setup lang="ts">
import type { PokemonListItem } from '../composables/usePokemonList'
import { onMounted } from 'vue'
import { usePokemonList } from '../composables/usePokemonList'
const { pokemonList, fetchPokemonList } = usePokemonList()

onMounted(() => {
    fetchPokemonList()
})
</script>

<style scoped></style>
