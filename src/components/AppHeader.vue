<template>

    <!-- Header Navigation -->
    
    <!-- Navigation -->
    <nav class="bg-aubergine text-parchment py-4 px-6 shadow-lg sticky top-0 z-50">
      <div class="container mx-auto flex justify-between items-center">
        <div class="flex items-center space-x-4">
          <button @click="toggleMobileMenu" class="md:hidden">
            <i data-feather="menu"></i>
          </button>
          <a href="#" class="text-2xl font-bold">MELEON</a>
        </div>
        
        <div class="hidden md:flex space-x-8">
          <a href="#" class="hover:text-casablanca transition">Shop</a>
          <a href="#" class="hover:text-casablanca transition">Collections</a>
          <a href="#" class="hover:text-casablanca transition">About</a>
          <a href="#" class="hover:text-casablanca transition">Contact</a>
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
        </div>
      </div>
      
      <!-- Mobile Menu -->
      <div v-if="mobileMenuOpen" class="md:hidden bg-burnt-umber py-4 px-6">
        <a href="#" class="block py-2 hover:text-casablanca transition">Shop</a>
        <a href="#" class="block py-2 hover:text-casablanca transition">Collections</a>
        <a href="#" class="block py-2 hover:text-casablanca transition">About</a>
        <a href="#" class="block py-2 hover:text-casablanca transition">Contact</a>
      </div>
    </nav>
</template>

<script>
import { ref } from 'vue'
import { useCartStore } from '@/stores/cart'

export default {
  name: 'AppHeader',
  setup() {
    const cartStore = useCartStore()
    const showLanguage = ref(false)
    const showCurrency = ref(false)
    const showAccount = ref(false)

    return {
      cartStore,
      showLanguage,
      showCurrency,
      showAccount
    }
  }
}
</script>

<style scoped>
.cart-icon {
  position: relative;
  display: inline-flex;
  align-items: center;
  color: #333;
  text-decoration: none;
}

.cart-count {
  position: absolute;
  top: -8px;
  right: -8px;
  background: #ff6b6b;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
}

.cart-text {
  margin-left: 8px;
}
</style>
