<template>
    <span class="text-sm font-bold text-white mb-2">STATISTIEKEN</span>
    <div class="bg-white rounded-lg shadow-xl p-6 mt-3 mb-7">
        <div class="grid gap-3">
            <div v-for="stat in stats" :key="stat.label" class="flex items-center">
                <span class="text-gray-400 w-24">{{ stat.label }}</span>
                <span class="font-semibold w-8 text-right">{{ stat.value }}</span>
                <div class="flex-1 ml-2">
                    <div class="w-full h-2 rounded-full bg-gray-100 relative">
                        <div :class="statBarClass(stat.label, stat.value)" :style="{ width: statBarWidth(stat.value) }"
                            class="absolute left-0 top-0 h-2 rounded-full transition-all"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, defineProps } from 'vue';

const props = defineProps<{ pokemon: any }>();

const statLabels = [
    { key: 'hp', label: 'HP' },
    { key: 'attack', label: 'Attack' },
    { key: 'defense', label: 'Defense' },
    { key: 'special-attack', label: 'Sp. Atk' },
    { key: 'special-defense', label: 'Sp. Def' },
    { key: 'speed', label: 'Speed' },
];

const stats = computed(() => {
    if (!props.pokemon?.stats) return [];
    const statMap: Record<string, number> = {};
    props.pokemon.stats.forEach((s: any) => {
        statMap[s.stat.name] = s.base_stat;
    });
    const statArr = statLabels.map(({ key, label }) => ({
        label,
        value: statMap[key] || 0,
    }));
    const total = statArr.reduce((sum, s) => sum + s.value, 0);
    statArr.push({ label: 'Total', value: total });
    return statArr;
});

//Calculation for width of stat bar
function statBarWidth(value: number) {
    const max = 100;
    return `${Math.min(100, Math.round((value / max) * 100))}%`;
}

function statBarClass(label: string, value: number) {
    //For getting the lowest 3 stats highlighted
    const statValues = stats.value.slice(0, -1).map(s => s.value);
    const sorted = [...statValues].sort((a, b) => a - b);
    const lowest = sorted.slice(0, 3);
    return lowest.includes(value) ? 'bg-red-400' : 'bg-green-400';
}
</script>

<style scoped>
.bg-white {
    border-radius: 16px;
}
</style>
