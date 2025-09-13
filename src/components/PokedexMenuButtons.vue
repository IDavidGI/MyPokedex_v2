<template>
    <div>
        <div class="flex flex-row gap-2 mb-4">
            <button id="my-team"
                class="relative border bg-gradient-to-r from-indigo-700 to-purple-600 text-white p-3 rounded-xl flex-1 text-center h-30 transition-transform duration-150 hover:scale-101 text-xl font-semibold overflow-hidden flex flex-row items-center justify-start">
                <div class="flex flex-col relative top-5">
                    <span class="text-2xl text-left font-semibold">Mijn team</span>
                    <span class="text-lg font-normal text-gray-100 text-left">0
                        pokemons</span>
                </div>
                <img src="/pokeball-silhouette.png" alt="Pokemon Silhouette"
                    class="absolute left-7/12 top-0/2 w-30 h-30 object-contain opacity-20 pointer-events-none ml-2" />
            </button>
            <button id="favorites" @click="emit('open-favorites')"
                class="relative border bg-gradient-to-r from-teal-400 to-cyan-400 text-white p-3 rounded-xl flex-1 text-center h-30 transition-transform duration-150 hover:scale-101 overflow-hidden flex flex-row items-center justify-start">
                <div class="flex flex-col relative top-5">
                    <span class="text-2xl text-left font-semibold">Favorieten</span>
                    <span class="text-lg font-normal text-gray-100 text-left">{{ props.favorites.length }}
                        pokemons</span>
                </div>
                <img src="/pokeball-silhouette.png" alt="Pokemon Silhouette"
                    class="absolute left-7/12 top-0/2 w-30 h-30 object-contain opacity-20 pointer-events-none ml-2" />
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
const props = defineProps<{ favorites: any[] }>();
const emit = defineEmits(['open-favorites']);
</script>

<style scoped></style>