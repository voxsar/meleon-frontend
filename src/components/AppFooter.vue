<template>
  <!-- Footer -->
    <footer class="bg-aubergine text-parchment py-12 px-6">
      <div class="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 class="text-xl font-bold mb-4">MELEON</h3>
          <p class="text-thatch">Premium men's accessories for the modern gentleman.</p>
        </div>
        <div>
          <h4 class="font-bold mb-4">Shop</h4>
          <ul class="space-y-2">
            <li><a href="#" class="text-thatch hover:text-casablanca transition">All Products</a></li>
            <li><a href="#" class="text-thatch hover:text-casablanca transition">New Arrivals</a></li>
            <li><a href="#" class="text-thatch hover:text-casablanca transition">Best Sellers</a></li>
            <li><a href="#" class="text-thatch hover:text-casablanca transition">Sale</a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-bold mb-4">Company</h4>
          <ul class="space-y-2">
            <li><a href="#" class="text-thatch hover:text-casablanca transition">About Us</a></li>
            <li><a href="#" class="text-thatch hover:text-casablanca transition">Contact</a></li>
            <li><a href="#" class="text-thatch hover:text-casablanca transition">FAQ</a></li>
            <li><a href="#" class="text-thatch hover:text-casablanca transition">Shipping & Returns</a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-bold mb-4">Connect</h4>
          <div class="flex space-x-4">
            <a href="#" class="text-thatch hover:text-casablanca transition"><i data-feather="facebook"></i></a>
            <a href="#" class="text-thatch hover:text-casablanca transition"><i data-feather="instagram"></i></a>
            <a href="#" class="text-thatch hover:text-casablanca transition"><i data-feather="twitter"></i></a>
          </div>
          <div class="mt-4">
            <p class="text-thatch">Subscribe to our newsletter</p>
            <div class="flex mt-2">
              <input type="email" placeholder="Your email" class="bg-burnt-umber text-parchment px-3 py-2 rounded-l focus:outline-none w-full">
              <button class="bg-jaffa hover:bg-tuscany text-white px-4 rounded-r transition">
                <i data-feather="send"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="container mx-auto border-t border-burnt-umber mt-8 pt-8 text-center text-thatch text-sm">
        <p>&copy; 2023 Meleon. All rights reserved.</p>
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
