<template>
    <div class="p-1">
        <ul class="space-y-4">
            <li v-for="pokemon in pokemonList" :key="pokemon.id"
                class="bg-white rounded-xl shadow-md shadow-gray-100 flex items-center px-4 py-3">
                <img :src="pokemon.image" :alt="pokemon.name" class="w-14 h-14 object-contain mr-4" />
                <div class="flex-1">
                    <div class="font-bold text-lg">{{ pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)
                        }}</div>
                    <div class="text-s text-gray-400">Nr. {{ pokemon.id.toString().padStart(3, '0') }}</div>
                </div>
                <div class="flex flex-col items-end ml-auto">
                    <div class="flex space-x-1">
                        <span v-for="type in pokemon.types" :key="type"
                            :class="['px-3 content-center rounded-full text-white text-xs', `type-${type}`]">
                            {{ type.charAt(0).toUpperCase() + type.slice(1) }}
                        </span>
                        <span class="ml-2 text-gray-400 text-xl font-bold">&gt;</span>
                    </div>
                </div>
            </li>
        </ul>
    </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { usePokemonList } from '../composables/usePokemonList'
const { pokemonList, fetchPokemonList } = usePokemonList()

onMounted(() => {
    fetchPokemonList()
})
</script>

<style scoped></style>