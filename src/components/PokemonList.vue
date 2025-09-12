<template>
    <div class="p-1">
        <ul class="space-y-4">
            <li v-for="pokemon in props.pokemonList" :key="pokemon.id"
                class="bg-white rounded-xl shadow-lg shadow-gray-100 flex items-center px-4 py-3 transition-transform duration-150 hover:scale-101 cursor-pointer"
                @click="handleSelect(pokemon)">
                <img :src="pokemon.image" :alt="pokemon.name" class="w-14 h-14 object-contain mr-4" />
                <div class="flex-1">
                    <div class="font-bold text-lg">{{ pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1) }}
                    </div>
                    <div class="text-s text-gray-400">Nr. {{ pokemon.id.toString().padStart(3, '0') }}</div>
                </div>
                <div class="flex flex-col items-end ml-auto">
                    <div class="flex space-x-1 mb-5 relative mr-0">
                        <span v-for="type in pokemon.types" :key="type"
                            :class="['h-5 px-3 content-center rounded-full text-white text-xs', `type-${type}`]">
                            {{ type.charAt(0).toUpperCase() + type.slice(1) }}
                        </span>
                        <span id="arrow"
                            class="relative left-0 bottom-1.5 ml-2 text-gray-300 text-lg font-bold flex items-start">&gt;</span>
                    </div>
                </div>
            </li>
        </ul>
    </div>
</template>

<script setup lang="ts">
const props = defineProps<{ pokemonList: any[] }>();
const emit = defineEmits<{ (e: 'select', id: number): void }>();

function handleSelect(pokemon: any) {
    emit('select', pokemon.id);
}
</script>

<style scoped></style>