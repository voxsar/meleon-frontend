<template>
  <footer class="bg-aubergine text-parchment mt-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <h3 class="text-lg font-medium mb-4">Shop</h3>
          <ul class="space-y-2">
            <li><a href="#" class="text-thatch hover:text-casablanca transition">All Products</a></li>
            <li><a href="#" class="text-thatch hover:text-casablanca transition">New Arrivals</a></li>
            <li><a href="#" class="text-thatch hover:text-casablanca transition">Best Sellers</a></li>
            <li><a href="#" class="text-thatch hover:text-casablanca transition">Special Offers</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-lg font-medium mb-4">Customer Service</h3>
          <ul class="space-y-2">
            <li><a href="#" class="text-thatch hover:text-casablanca transition">Contact Us</a></li>
            <li><a href="#" class="text-thatch hover:text-casablanca transition">FAQs</a></li>
            <li><a href="#" class="text-thatch hover:text-casablanca transition">Shipping & Returns</a></li>
            <li><a href="#" class="text-thatch hover:text-casablanca transition">Size Guide</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-lg font-medium mb-4">About Meleon</h3>
          <ul class="space-y-2">
            <li><a href="#" class="text-thatch hover:text-casablanca transition">Our Story</a></li>
            <li><a href="#" class="text-thatch hover:text-casablanca transition">Blog</a></li>
            <li><a href="#" class="text-thatch hover:text-casablanca transition">Careers</a></li>
            <li><a href="#" class="text-thatch hover:text-casablanca transition">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-lg font-medium mb-4">Connect With Us</h3>
          <div class="flex space-x-4">
            <a href="#" class="text-thatch hover:text-casablanca transition"><i data-feather="facebook"></i></a>
            <a href="#" class="text-thatch hover:text-casablanca transition"><i data-feather="instagram"></i></a>
            <a href="#" class="text-thatch hover:text-casablanca transition"><i data-feather="twitter"></i></a>
            <a href="#" class="text-thatch hover:text-casablanca transition"><i data-feather="youtube"></i></a>
          </div>
          <div class="mt-4">
            <h4 class="text-sm font-medium mb-2">Subscribe to our newsletter</h4>
            <div class="flex">
              <input v-model="email" type="email" placeholder="Your email" class="flex-1 bg-burnt-umber text-parchment px-3 py-2 rounded-l focus:outline-none">
              <button @click="subscribeNewsletter" class="bg-jaffa hover:bg-tuscany text-white px-4 py-2 rounded-r transition">
                <i data-feather="send"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="mt-12 border-t border-burnt-umber pt-8 flex flex-col md:flex-row justify-between items-center">
        <p class="text-thatch text-sm">© 2023 Meleon. All rights reserved.</p>
        <div class="mt-4 md:mt-0 flex space-x-6">
          <img src="http://static.photos/payments/200x200/24" alt="Visa" class="h-8">
          <img src="http://static.photos/payments/200x200/25" alt="Mastercard" class="h-8">
          <img src="http://static.photos/payments/200x200/26" alt="LANKAQR" class="h-8">
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
import { ref } from 'vue'

export default {
  name: 'AppFooter',
  setup() {
    const email = ref('')

    const subscribeNewsletter = () => {
      if (email.value) {
        // Here you would integrate with your newsletter service
        console.log('Newsletter subscription:', email.value)
        alert('Thank you for subscribing to our newsletter!')
        email.value = ''
      }
    }

    return {
      email,
      subscribeNewsletter
    }
  }
}
</script>

<style scoped>
/* Component-specific styles if needed */
</style>
