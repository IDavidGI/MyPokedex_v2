<template>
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
                <div class="flex flex-col relative top-5">
                    <span class="text-2xl text-left">Favorieten</span>
                    <span class="text-sm font-normal text-gray-200 text-left">{{ props.favorites.length }}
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
</script>

<style scoped></style>