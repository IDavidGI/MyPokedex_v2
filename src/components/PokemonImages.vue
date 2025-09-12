<template>
    <Carousel v-bind="carouselConfig">
        <Slide v-for="(img) in images">
            <img class="carousel__item h-70 w-70" :src="img" alt="Pokemon Image" />
        </Slide>

        <template #addons>
            <Navigation />
        </template>
    </Carousel>
</template>

<script setup lang="ts">
import { defineProps, computed } from 'vue';
import 'vue3-carousel/carousel.css'
import { Carousel, Slide, Navigation } from 'vue3-carousel'

const carouselConfig = {
    itemsToShow: 1,
    wrapAround: true
}

const props = defineProps<{ pokemon: any }>();

const images = computed(() => {
    return [
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${props.pokemon?.id}.png`,
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${props.pokemon?.id}.svg`,
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${props.pokemon?.id}.png`
    ]
});
</script>

<style scoped>
.carousel {
    --vc-nav-color: rgb(204, 204, 204);
    --vc-nav-color-hover: white;
}
</style>
