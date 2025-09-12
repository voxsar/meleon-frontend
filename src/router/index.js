import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Shop from '@/views/Shop.vue'
import Collections from '@/views/Collections.vue'
import ProductDetail from '@/views/ProductDetail.vue'
import NewProduct from '@/views/NewProduct.vue'
import Cart from '@/views/Cart.vue'
import Checkout from '@/views/Checkout.vue'
import ThankYou from '@/views/ThankYou.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/shop',
    name: 'Shop',
    component: Shop
  },
  {
    path: '/collections',
    name: 'Collections',
    component: Collections
  },
  {
    path: '/collections/:id',
    name: 'CollectionDetail',
    component: Collections,
    props: true
  },
  {
    path: '/product/new',
    name: 'NewProduct',
    component: NewProduct
  },
  {
    path: '/product/:handle',
    name: 'ProductDetail',
    component: ProductDetail,
    props: true
  },
  {
    path: '/cart',
    name: 'Cart',
    component: Cart
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: Checkout
  },
  {
    path: '/thank-you',
    name: 'ThankYou',
    component: ThankYou
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
