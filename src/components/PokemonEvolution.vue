<template>
    <span class="text-sm font-bold text-white">EVOLUTIE</span>
    <div class="rounded-xl mt-2 mb-2">
        <ul class="space-y-4">
            <li v-for="poke in evolution" :key="poke.name"
                :class="[poke.name === pokemon?.name ? 'bg-white' : 'bg-gray-50 opacity-75', 'rounded-xl shadow-lg flex items-center px-4 py-3']">
                <img :src="`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${poke.id}.png`"
                    :alt="poke.name" class="w-14 h-14 object-contain mr-4" />
                <div class="flex-1">
                    <div class="font-bold text-lg">{{ poke.name.charAt(0).toUpperCase() + poke.name.slice(1) }}</div>
                    <div class="text-s text-gray-400">Nr. {{ poke.id.toString().padStart(3, '0') }}</div>
                </div>
                <div class="flex flex-col items-end ml-auto">
                    <div class="flex space-x-1 mb-5 relative mr-0">
                        <span v-for="type in poke.types" :key="type"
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

<script setup>
const props = defineProps({
    evolution: { type: Array, required: true },
    pokemon: { type: Object, required: false }
});

</script>

<style scoped>
.bg-green-200 {
    background: linear-gradient(135deg, #b7e4c7 0%, #a0c4ff 100%);
}

.rounded-xl {
    border-radius: 1rem;
}

.rounded-2xl {
    border-radius: 1.25rem;
}
</style>
