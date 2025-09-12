<template>
    <span class="text-sm font-bold text-white mb-2">INFO</span>
    <div class="bg-white rounded-lg shadow-xl p-6 mt-3">
        <p class=" mb-4 text-gray-900 font-semibold">{{ description }}</p>
        <div class="grid gap-2">
            <div class="flex items-center">
                <span class="text-gray-400 w-28">Type</span>
                <span v-for="type in types" :key="type"
                    :class="['px-3 py-1 rounded-full text-white text-xs font-semibold mr-2', `type-${type}`]">
                    {{ type.charAt(0).toUpperCase() + type.slice(1) }}
                </span>
            </div>
            <div class="flex items-center">
                <span class="text-gray-400 w-28">Nummer</span>
                <span class="font-semibold">{{ number }}</span>
            </div>
            <div class="flex items-center">
                <span class="text-gray-400 w-28">Gewicht</span>
                <span class="font-semibold">{{ weight }} kg</span>
            </div>
            <div class="flex items-center">
                <span class="text-gray-400 w-28">Hoogte</span>
                <span class="font-semibold">{{ height }}m</span>
            </div>
            <div class="flex items-center">
                <span class="text-gray-400 w-28">Categorie</span>
                <span class="font-semibold">{{ category.charAt(0).toUpperCase() + category.slice(1) }}</span>
            </div>
            <div class="flex items-center">
                <span class="text-gray-400 w-28">Geslacht</span>
                <span class="font-semibold">{{ gender }}</span>
            </div>
            <div class="flex items-center">
                <span class="text-gray-400 w-28">Vaardigheden</span>
                <span class="font-semibold">{{ ability.charAt(0).toUpperCase() + ability.slice(1) }}</span>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, defineProps } from 'vue';

const props = defineProps<{ pokemon: any }>();

const description = computed(() => props.pokemon?.description);


const types = computed(() => props.pokemon?.types?.map((t: any) => t.type.name) || []);
const number = computed(() => props.pokemon?.id?.toString().padStart(3, '0') || '');
const weight = computed(() => props.pokemon ? (props.pokemon.weight / 10) : '');
const height = computed(() => props.pokemon ? (props.pokemon.height / 10) : '');
const category = computed(() => props.pokemon?.category || '');
const ability = computed(() => props.pokemon?.abilities?.[0]?.ability?.name || '');
const gender = computed(() => props.pokemon?.gender || '');
</script>

<style scoped>
.bg-white {
    border-radius: 16px;
}
</style>
