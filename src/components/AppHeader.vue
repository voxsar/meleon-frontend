<template>
  <nav class="bg-white shadow-sm sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <div class="flex items-center">
          <router-link to="/" class="flex-shrink-0 flex items-center">
            <span class="text-xl font-bold text-blue-800">MELEON</span>
          </router-link>
          <div class="hidden sm:ml-6 sm:flex sm:space-x-8">
            <router-link
              to="/"
              :class="[
                'inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium',
                isActive('/')
                  ? 'border-blue-500 text-gray-900'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              ]"
              >Home</router-link>
            <router-link
              to="/shop"
              :class="[
                'inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium',
                isActive('/shop')
                  ? 'border-blue-500 text-gray-900'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              ]"
              >Shop</router-link>
            <router-link
              to="/collections"
              :class="[
                'inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium',
                isActive('/collections')
                  ? 'border-blue-500 text-gray-900'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              ]"
              >Collections</router-link>
            <router-link
              to="/about"
              :class="[
                'inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium',
                isActive('/about')
                  ? 'border-blue-500 text-gray-900'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              ]"
              >About</router-link>
          </div>
        </div>
        <div class="hidden sm:ml-6 sm:flex sm:items-center">
          <div class="relative mx-4">
            <input type="text" class="border border-gray-300 rounded-md py-1 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Search..." />
            <button class="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500">
              <i data-feather="search"></i>
            </button>
          </div>
          <button class="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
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
    </div>
    <div v-if="mobileMenuOpen" class="sm:hidden">
      <div class="pt-2 pb-3 space-y-1">
        <router-link
          @click="closeMobileMenu"
          to="/"
          :class="[
            'block pl-3 pr-4 py-2 border-l-4 text-base font-medium',
            isActive('/')
              ? 'border-blue-500 text-gray-900'
              : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 hover:bg-gray-50'
          ]"
          >Home</router-link>
        <router-link
          @click="closeMobileMenu"
          to="/shop"
          :class="[
            'block pl-3 pr-4 py-2 border-l-4 text-base font-medium',
            isActive('/shop')
              ? 'border-blue-500 text-gray-900'
              : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 hover:bg-gray-50'
          ]"
          >Shop</router-link>
        <router-link
          @click="closeMobileMenu"
          to="/collections"
          :class="[
            'block pl-3 pr-4 py-2 border-l-4 text-base font-medium',
            isActive('/collections')
              ? 'border-blue-500 text-gray-900'
              : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 hover:bg-gray-50'
          ]"
          >Collections</router-link>
        <router-link
          @click="closeMobileMenu"
          to="/about"
          :class="[
            'block pl-3 pr-4 py-2 border-l-4 text-base font-medium',
            isActive('/about')
              ? 'border-blue-500 text-gray-900'
              : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 hover:bg-gray-50'
          ]"
          >About</router-link>
      </div>
    </div>
  </nav>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '@/stores/cart'

export default {
  name: 'AppHeader',
  setup() {
    const cartStore = useCartStore()
    const route = useRoute()
    const mobileMenuOpen = ref(false)

    const toggleMobileMenu = () => {
      mobileMenuOpen.value = !mobileMenuOpen.value
    }

    const closeMobileMenu = () => {
      mobileMenuOpen.value = false
    }

    const cartItemCount = computed(() => cartStore.items.length)

    const isActive = (path) => route.path === path

    onMounted(() => {
      if (window.feather) {
        window.feather.replace()
      }
    })

    return {
      mobileMenuOpen,
      toggleMobileMenu,
      closeMobileMenu,
      cartItemCount,
      isActive
    }
  }
}
</script>

<style scoped>
</style>
