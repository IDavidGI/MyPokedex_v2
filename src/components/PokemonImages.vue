<template>
    <Carousel v-bind="carouselConfig">
        <Slide v-for="(img, idx) in images" :key="idx">
            <img class="carousel__item h-70 w-70 cursor-pointer" :src="img" alt="Pokemon Image"
                @click="showLightbox(idx)" />
        </Slide>

        <template #addons>
            <Navigation />
        </template>
    </Carousel>
    <VueEasyLightbox :visible="visible" :imgs="images" :index="lightboxIndex" @hide="visible = false" />
</template>

<script setup lang="ts">
import { defineProps, computed, ref } from 'vue';
import 'vue3-carousel/carousel.css'
import VueEasyLightbox from 'vue-easy-lightbox';
import { Carousel, Slide, Navigation } from 'vue3-carousel'

const visible = ref(false);
const lightboxIndex = ref(0);

function showLightbox(idx: number) {
    lightboxIndex.value = idx;
    visible.value = true;
}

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
