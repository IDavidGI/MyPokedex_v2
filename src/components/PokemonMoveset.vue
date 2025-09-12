<template>
    <span class="text-sm font-bold text-white mb-2">MOVESET</span>
    <div class="bg-white rounded-xl shadow-xl p-6 mt-2 mb-2">
        <div class="grid grid-cols-2 gap-x-8 gap-y-3">
            <template v-for="row in [0, 1]">
                <div v-for="col in [0, 1]" :key="moves[row * 2 + col]?.name"
                    class="flex items-center gap-2 min-w-[120px]">
                    <span v-if="moves[row * 2 + col]" :class="levelBadgeClass(moves[row * 2 + col].level)"
                        class="px-3 py-1 rounded-full text-xs font-semibold">Level {{ moves[row * 2 + col].level
                        }}</span>
                    <span v-if="moves[row * 2 + col]" class="text-base font-medium text-gray-700">{{ moves[row * 2 +
                        col].name.charAt(0).toUpperCase() + moves[row * 2 + col].name.slice(1) }}</span>
                </div>
            </template>
        </div>
    </div>
</template>

<script setup>

const props = defineProps({
    moves: {
        type: Array,
        required: true
    }
})

function levelBadgeClass(level) {
    if (level == 0) return 'bg-gray-100 text-gray-700 border-2 border-gray-400';
    if (level == 1) return 'bg-purple-100 text-purple-700 border-2 border-purple-400';
    if (level <= 20) return 'bg-teal-100 text-teal-700 border-2 border-teal-400';
    return 'bg-orange-100 text-orange-700 border-2 border-orange-400';
}

</script>

<style scoped>
.bg-green-200 {
    background: linear-gradient(135deg, #b7e4c7 0%, #a0c4ff 100%);
}

.rounded-xl {
    border-radius: 1rem;
}

.min-w-\[120px\] {
    min-width: 120px;
}
</style>
