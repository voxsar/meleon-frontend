<template>
  <Carousel :items-to-show="1" :wrap-around="true">
    <Slide v-for="product in products" :key="product.id">
      <ProductCard :product="product" />
    </Slide>
  </Carousel>
</template>

<script>
import { Carousel, Slide } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'
import ProductCard from './ProductCard.vue'

export default {
  name: 'ProductCarousel',
  components: {
    Carousel,
    Slide,
    ProductCard
  },
  props: {
    products: {
      type: Array,
      default: () => []
    }
  }
}
</script>
