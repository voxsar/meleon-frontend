<template>

    <!-- Header Navigation -->
    
    <!-- Navigation -->
    <nav class="bg-aubergine text-parchment py-4 px-6 shadow-lg sticky top-0 z-50">
      <div class="container mx-auto flex justify-between items-center">
        <div class="flex items-center space-x-4">
          <button @click="toggleMobileMenu" class="md:hidden">
            <i data-feather="menu"></i>
          </button>
          <router-link to="/" class="text-2xl font-bold">MELEON</router-link>
        </div>

        <div class="hidden md:flex space-x-8">
          <router-link
            to="/"
            class="hover:text-casablanca transition border-b-2 border-transparent"
            exact-active-class="border-blue-500 text-blue-500"
          >Home</router-link>
          <router-link
            to="/shop"
            class="hover:text-casablanca transition border-b-2 border-transparent"
            active-class="border-blue-500 text-blue-500"
          >Shop</router-link>
          <router-link
            to="/collections"
            class="hover:text-casablanca transition border-b-2 border-transparent"
            active-class="border-blue-500 text-blue-500"
          >Collections</router-link>
          <router-link
            to="/about"
            class="hover:text-casablanca transition border-b-2 border-transparent"
            active-class="border-blue-500 text-blue-500"
          >About</router-link>
        </div>
        
        <div class="flex items-center space-x-6">
          <button class="relative">
            <i data-feather="search"></i>
          </button>
          <button class="relative" @click="toggleCart">
            <i data-feather="shopping-cag"></i>
            <span v-if="cartItems.length > 0" class="absolute -top-2 -right-2 bg-jaffa text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {{ cartItems.length }}
            </span>
          </button>
          <button>

            <i data-feather="user"></i>
          </button>
          <router-link to="/cart" class="ml-3 p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 relative">
            <i data-feather="shopping-cart"></i>
            <span v-if="cartItemCount > 0" class="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{{ cartItemCount }}</span>
          </router-link>
        </div>
        <div class="-mr-2 flex items-center sm:hidden">
          <button type="button" @click="toggleMobileMenu" class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500">
            <i data-feather="menu"></i>
          </button>
        </div>
      </div>
      
      <!-- Mobile Menu -->
      <div v-if="mobileMenuOpen" class="md:hidden bg-burnt-umber py-4 px-6">
        <router-link
          to="/"
          class="block py-2 hover:text-casablanca transition border-b-2 border-transparent"
          exact-active-class="border-blue-500 text-blue-500"
          @click="toggleMobileMenu"
        >Home</router-link>
        <router-link
          to="/shop"
          class="block py-2 hover:text-casablanca transition border-b-2 border-transparent"
          active-class="border-blue-500 text-blue-500"
          @click="toggleMobileMenu"
        >Shop</router-link>
        <router-link
          to="/collections"
          class="block py-2 hover:text-casablanca transition border-b-2 border-transparent"
          active-class="border-blue-500 text-blue-500"
          @click="toggleMobileMenu"
        >Collections</router-link>
        <router-link
          to="/about"
          class="block py-2 hover:text-casablanca transition border-b-2 border-transparent"
          active-class="border-blue-500 text-blue-500"
          @click="toggleMobileMenu"
        >About</router-link>

    </div>
    <div v-if="mobileMenuOpen" class="sm:hidden">
      <div class="pt-2 pb-3 space-y-1">
        <router-link @click="closeMobileMenu" to="/" class="block pl-3 pr-4 py-2 border-l-4 border-blue-500 text-base font-medium text-blue-700">Home</router-link>
        <router-link @click="closeMobileMenu" to="/shop" class="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800">Shop</router-link>
        <router-link @click="closeMobileMenu" to="/collections" class="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800">Collections</router-link>
        <router-link @click="closeMobileMenu" to="/about" class="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800">About</router-link>

      </div>
    </div>
  </nav>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useCartStore } from '@/stores/cart'

export default {
  name: 'AppHeader',
  setup() {
    const cartStore = useCartStore()
    const mobileMenuOpen = ref(false)

    const toggleMobileMenu = () => {
      mobileMenuOpen.value = !mobileMenuOpen.value
    }

    const closeMobileMenu = () => {
      mobileMenuOpen.value = false
    }

    const cartItemCount = computed(() => cartStore.items.length)

    onMounted(() => {
      if (window.feather) {
        window.feather.replace()
      }
    })

    return {
      mobileMenuOpen,
      toggleMobileMenu,
      closeMobileMenu,
      cartItemCount
    }
  }
}
</script>

<style scoped>
</style>
