<template>
  <div class="bg-parchment font-sans">
    <!-- Navigation (same as index.html) -->
    <nav class="bg-aubergine text-parchment py-4 px-6 shadow-lg sticky top-0 z-50">
      <div class="container mx-auto flex justify-between items-center">
        <div class="flex items-center space-x-4">
          <button @click="toggleMobileMenu" class="md:hidden">
            <i data-feather="menu"></i>
          </button>
          <router-link to="/" class="text-2xl font-bold">MELEON</router-link>
        </div>

        <div class="hidden md:flex space-x-8">
          <router-link to="/shop" class="hover:text-casablanca transition">Shop</router-link>
          <router-link to="/collections" class="hover:text-casablanca transition">Collections</router-link>
          <router-link to="/about" class="hover:text-casablanca transition">About</router-link>
          <router-link to="/contact" class="hover:text-casablanca transition">Contact</router-link>
        </div>

        <div class="flex items-center space-x-6">
          <button class="relative">
            <i data-feather="search"></i>
          </button>
          <button class="relative" @click="toggleCart">
            <i data-feather="shopping-cart"></i>
            <span
              v-if="cartItems.length > 0"
              class="absolute -top-2 -right-2 bg-jaffa text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
            >
              {{ cartItems.length }}
            </span>
          </button>
          <button>
            <i data-feather="user"></i>
          </button>
        </div>
      </div>
    </nav>

    <!-- Product Detail Section -->
    <section class="py-12 px-6">
      <div class="container mx-auto">
        <div class="flex flex-col md:flex-row gap-12">
          <!-- Product Gallery -->
          <div class="md:w-1/2">
            <div class="product-gallery">
              <div class="product-gallery-main rounded-lg overflow-hidden">
                <img :src="mainImage" :alt="product.name" class="w-full h-full object-cover">
              </div>
              <div
                v-for="(image, index) in product.images"
                :key="index"
                class="cursor-pointer rounded overflow-hidden border-2 transition"
                :class="{'border-jaffa': mainImage === image, 'border-transparent': mainImage !== image}"
                @click="mainImage = image"
              >
                <img :src="image" :alt="product.name" class="w-full h-24 object-cover">
              </div>
            </div>
          </div>

          <!-- Product Info -->
          <div class="md:w-1/2">
            <div class="mb-6">
              <span class="text-thatch">{{ product.category }}</span>
              <h1 class="text-3xl font-bold text-aubergine mt-2">{{ product.name }}</h1>
              <div class="flex items-center mt-4">
                <div class="flex text-casablanca">
                  <i data-feather="star" fill="currentColor"></i>
                  <i data-feather="star" fill="currentColor"></i>
                  <i data-feather="star" fill="currentColor"></i>
                  <i data-feather="star" fill="currentColor"></i>
                  <i data-feather="star"></i>
                </div>
                <span class="text-thatch ml-2">(24 reviews)</span>
              </div>
            </div>

            <div class="mb-6">
              <span class="text-2xl font-bold text-jaffa">LKR {{ product.price.toFixed(2) }}</span>
              <span v-if="product.originalPrice" class="text-thatch line-through ml-2">LKR {{ product.originalPrice.toFixed(2) }}</span>
              <span v-if="product.discount" class="bg-mojo text-white text-xs px-2 py-1 rounded ml-2">{{ product.discount }}% OFF</span>
            </div>

            <div class="mb-6">
              <div class="flex items-center mb-2">
                <span class="font-medium text-aubergine mr-2">Availability:</span>
                <span v-if="product.stock > 5" class="text-green-600">In Stock</span>
                <span v-else-if="product.stock > 0" class="text-mojo">Only {{ product.stock }} left</span>
                <span v-else class="text-thatch">Out of Stock</span>
              </div>

              <p v-if="product.sourcing" class="text-thatch text-sm">
                <i data-feather="clock" class="inline mr-1" width="14" height="14"></i>
                {{ product.sourcing }}
              </p>
            </div>

            <div class="mb-6">
              <h3 class="font-bold text-aubergine mb-2">Description</h3>
              <p class="text-thatch">{{ product.description }}</p>
            </div>

            <div v-if="product.sizes" class="mb-6">
              <h3 class="font-bold text-aubergine mb-2">Size</h3>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="size in product.sizes"
                  :key="size"
                  @click="selectedSize = size"
                  class="px-4 py-2 border rounded-full hover:bg-aubergine hover:text-white transition"
                  :class="{'bg-aubergine text-white': selectedSize === size, 'border-thatch text-aubergine': selectedSize !== size}"
                >
                  {{ size }}
                </button>
              </div>
            </div>

            <div v-if="product.colors" class="mb-6">
              <h3 class="font-bold text-aubergine mb-2">Color</h3>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="color in product.colors"
                  :key="color"
                  @click="selectedColor = color"
                  class="w-8 h-8 rounded-full border-2 transition"
                  :class="{'border-jaffa': selectedColor === color, 'border-transparent': selectedColor !== color}"
                  :style="`background-color: ${color}`"
                  :title="color"
                ></button>
              </div>
            </div>

            <div class="mb-8">
              <div class="flex items-center mb-4">
                <button
                  @click="quantity > 1 ? quantity-- : null"
                  class="w-10 h-10 flex items-center justify-center border rounded-l hover:bg-aubergine hover:text-white transition"
                >
                  -
                </button>
                <div class="w-16 h-10 flex items-center justify-center border-t border-b text-center">
                  {{ quantity }}
                </div>
                <button
                  @click="quantity < product.stock ? quantity++ : null"
                  class="w-10 h-10 flex items-center justify-center border rounded-r hover:bg-aubergine hover:text-white transition"
                >
                  +
                </button>
              </div>
              <button
                class="w-full bg-jaffa hover:bg-tuscany text-white font-bold py-3 rounded-full transition mb-4"
                @click="addToCart"
              >
                Add to Cart
              </button>
              <button class="border-2 border-jaffa text-jaffa hover:bg-jaffa hover:text-white font-bold py-2 px-4 rounded-full transition mb-6">
                Add to Wishlist
              </button>
              <div class="flex space-x-4">
                <a href="#" class="flex items-center text-thatch hover:text-aubergine transition">
                  <i data-feather="truck" class="mr-2"></i>
                  Free Shipping
                </a>
                <a href="#" class="flex items-center text-thatch hover:text-aubergine transition">
                  <i data-feather="refresh-cw" class="mr-2"></i>
                  Easy Returns
                </a>
              </div>
            </div>

            <div>
              <div class="border-b border-parchment mb-6">
                <button
                  v-for="tab in tabs"
                  :key="tab.id"
                  @click="activeTab = tab.id"
                  class="pb-2 px-4 border-b-2 -mb-px font-medium text-sm transition-colors duration-200"
                  :class="{'border-jaffa text-jaffa': activeTab === tab.id, 'border-transparent text-thatch hover:text-aubergine': activeTab !== tab.id}"
                >
                  {{ tab.name }}
                </button>
              </div>
              <div v-if="activeTab === 'details'">
                <ul class="list-disc list-inside text-thatch space-y-2">
                  <li v-for="(detail, index) in product.details" :key="index">{{ detail }}</li>
                </ul>
              </div>
              <div v-else-if="activeTab === 'specs'">
                <table class="w-full text-thatch text-sm">
                  <tbody>
                    <tr v-for="(spec, index) in product.specs" :key="index">
                      <td class="font-medium py-1 pr-4">{{ spec.name }}</td>
                      <td class="py-1">{{ spec.value }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div v-else-if="activeTab === 'reviews'">
                <div class="space-y-6">
                  <div
                    v-for="review in product.reviews"
                    :key="review.id"
                    class="border-b border-parchment pb-6"
                  >
                    <div class="flex justify-between items-center mb-2">
                      <h4 class="font-medium text-aubergine">{{ review.title }}</h4>
                      <div class="flex text-casablanca">
                        <i
                          v-for="n in 5"
                          :key="n"
                          data-feather="star"
                          :fill="n <= review.rating ? 'currentColor' : 'none'"
                        ></i>
                      </div>
                    </div>
                    <p class="text-thatch mb-2">{{ review.content }}</p>
                    <div class="text-sm text-thatch">
                      <span>{{ review.author }}</span>
                      <span class="mx-2">•</span>
                      <span>{{ review.date }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Related Products -->
        <div class="mt-24">
          <h2 class="text-2xl font-bold text-aubergine mb-6">You May Also Like</h2>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div
              v-for="product in relatedProducts"
              :key="product.id"
              class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition p-4"
            >
              <img :src="product.image" :alt="product.name" class="w-full h-40 object-cover rounded mb-4">
              <h3 class="font-medium text-aubergine mb-2">{{ product.name }}</h3>
              <p class="text-sm text-thatch mb-2">{{ product.category }}</p>
              <div class="flex items-center justify-between">
                <span class="font-bold text-jaffa">LKR {{ product.price.toFixed(2) }}</span>
                <span v-if="product.discount" class="text-xs bg-mojo text-white px-2 py-1 rounded">{{ product.discount }}% OFF</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Cart Overlay -->
    <div
      class="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ease-in-out"
      :class="{'opacity-100 visible': cartOpen, 'opacity-0 invisible': !cartOpen}"
      @click="toggleCart"
    ></div>

    <div
      class="fixed top-0 right-0 h-full w-full md:w-96 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out"
      :class="{'translate-x-0': cartOpen, 'translate-x-full': !cartOpen}"
    >
      <div class="p-6 h-full flex flex-col">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-xl font-bold text-aubergine">Your Cart ({{ cartItems.length }})</h2>
          <button @click="toggleCart">
            <i data-feather="x"></i>
          </button>
        </div>

        <div class="flex-grow overflow-y-auto mb-4">
          <transition-group name="cart-item">
            <div
              v-for="item in cartItems"
              :key="item.id"
              class="flex items-center py-4 border-b border-parchment"
            >
              <img :src="item.image" :alt="item.name" class="w-16 h-16 object-cover rounded">
              <div class="ml-4 flex-grow">
                <h3 class="font-medium text-aubergine">{{ item.name }}</h3>
                <p class="text-sm text-thatch">LKR {{ item.price.toFixed(2) }}</p>
                <div class="flex items-center mt-1">
                  <button
                    @click="updateQuantity(item, -1)"
                    class="w-6 h-6 flex items-center justify-center border rounded-full"
                  >
                    -
                  </button>
                  <span class="mx-2">{{ item.quantity }}</span>
                  <button
                    @click="updateQuantity(item, 1)"
                    class="w-6 h-6 flex items-center justify-center border rounded-full"
                  >
                    +
                  </button>
                </div>
              </div>
              <button @click="removeFromCart(item)" class="text-thatch hover:text-mojo">
                <i data-feather="trash-2"></i>
              </button>
            </div>
          </transition-group>

          <div v-if="cartItems.length === 0" class="text-center py-12">
            <i data-feather="shopping-bag" class="mx-auto text-thatch mb-4" width="48" height="48"></i>
            <p class="text-thatch">Your cart is empty</p>
          </div>
        </div>

        <div v-if="cartItems.length > 0" class="border-t border-parchment pt-4">
          <div class="flex justify-between mb-2">
            <span class="text-thatch">Subtotal</span>
            <span class="font-bold text-aubergine">LKR {{ cartTotal.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between mb-4">
            <span class="text-thatch">Shipping</span>
            <span class="font-bold text-aubergine">Calculated at checkout</span>
          </div>
          <button
            class="w-full bg-jaffa hover:bg-tuscany text-white font-bold py-3 rounded-full transition"
            @click="proceedToCheckout"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>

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
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AOS from 'aos'
import 'aos/dist/aos.css'
import feather from 'feather-icons'

const router = useRouter()

const mobileMenuOpen = ref(false)
const cartOpen = ref(false)
const cartItems = ref([])
const mainImage = ref('')
const selectedSize = ref('')
const selectedColor = ref('')
const quantity = ref(1)
const activeTab = ref('details')

const product = ref({
  id: 1,
  name: 'Premium Leather Belt',
  category: 'Belts',
  price: 3499.0,
  originalPrice: 3999.0,
  discount: 13,
  stock: 3,
  sourcing: 'Ships in 2-4 days (Mon/Wed/Fri)',
  description:
    'Handcrafted from full-grain Italian leather, this premium belt features a brushed nickel buckle and meticulous stitching for durability and timeless style.',
  images: [
    'http://static.photos/black/320x240/1',
    'http://static.photos/black/320x240/5',
    'http://static.photos/black/320x240/6',
    'http://static.photos/black/320x240/7'
  ],
  sizes: ['S', 'M', 'L', 'XL'],
  colors: ['#380917', '#8a2830', '#000000'],
  details: [
    'Made from full-grain Italian leather',
    'Brushed nickel buckle with secure fastening',
    'Stitched edges for durability',
    'Width: 3.5cm (1.4 inches)',
    'Available in multiple sizes and colors'
  ],
  specs: [
    { name: 'Material', value: '100% Italian Leather' },
    { name: 'Buckle', value: 'Brushed Nickel' },
    { name: 'Width', value: '3.5cm' },
    { name: 'Length', value: 'Adjustable (S: 95-105cm, M: 105-115cm, L: 115-125cm, XL: 125-135cm)' },
    { name: 'Care', value: 'Wipe clean with a damp cloth, condition occasionally' }
  ],
  reviews: [
    {
      id: 1,
      title: 'Excellent Quality',
      content:
        'The leather is thick and feels premium. The buckle is sturdy and looks great with both casual and formal attire.',
      author: 'John D.',
      date: 'October 15, 2023',
      rating: 4
    },
    {
      id: 2,
      title: 'Worth Every Penny',
      content:
        'I was hesitant about the price at first, but after receiving it I can say it was worth it. The craftsmanship is excellent.',
      author: 'Michael T.',
      date: 'September 28, 2023',
      rating: 5
    }
  ]
})

const relatedProducts = ref([
  { id: 2, name: 'Classic Leather Wallet', category: 'Wallets', price: 2499.0, discount: 10, stock: 10, image: 'http://static.photos/black/320x240/2' },
  { id: 3, name: 'Signature Cufflinks', category: 'Formal', price: 1999.0, stock: 8, image: 'http://static.photos/black/320x240/3' },
  { id: 4, name: 'Casual Canvas Belt', category: 'Belts', price: 1899.0, stock: 15, image: 'http://static.photos/black/320x240/4' },
  { id: 5, name: 'Leather Card Holder', category: 'Wallets', price: 1799.0, stock: 12, image: 'http://static.photos/black/320x240/8' }
])

const tabs = ref([
  { id: 'details', name: 'Details' },
  { id: 'specs', name: 'Specifications' },
  { id: 'reviews', name: 'Reviews (24)' }
])

const cartTotal = computed(() => {
  return cartItems.value.reduce((total, item) => total + item.price * item.quantity, 0)
})

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const toggleCart = () => {
  cartOpen.value = !cartOpen.value
}

const addToCart = () => {
  const cartItem = {
    ...product.value,
    image: mainImage.value,
    quantity: quantity.value,
    selectedSize: selectedSize.value,
    selectedColor: selectedColor.value
  }

  const existingItem = cartItems.value.find(
    item => item.id === cartItem.id && item.selectedSize === cartItem.selectedSize && item.selectedColor === cartItem.selectedColor
  )

  if (existingItem) {
    if (existingItem.quantity + quantity.value <= product.value.stock) {
      existingItem.quantity += quantity.value
    }
  } else {
    cartItems.value.push(cartItem)
  }

  cartOpen.value = true
}

const removeFromCart = item => {
  cartItems.value = cartItems.value.filter(
    cartItem =>
      !(
        cartItem.id === item.id &&
        cartItem.selectedSize === item.selectedSize &&
        cartItem.selectedColor === item.selectedColor
      )
  )
}

const updateQuantity = (item, change) => {
  const newQuantity = item.quantity + change

  if (newQuantity > 0 && newQuantity <= product.value.stock) {
    item.quantity = newQuantity
  } else if (newQuantity === 0) {
    removeFromCart(item)
  }
}

const proceedToCheckout = () => {
  cartOpen.value = false
  router.push('/checkout')
}

// Initialize default selections
mainImage.value = product.value.images[0]
selectedSize.value = product.value.sizes ? product.value.sizes[0] : ''
selectedColor.value = product.value.colors ? product.value.colors[0] : ''

onMounted(() => {
  AOS.init()
  feather.replace()
})
</script>

<style scoped>
.product-gallery {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}
.product-gallery-main {
  grid-column: span 3;
  grid-row: span 2;
}
@media (max-width: 768px) {
  .product-gallery {
    grid-template-columns: repeat(2, 1fr);
  }
  .product-gallery-main {
    grid-column: span 2;
  }
}
</style>

