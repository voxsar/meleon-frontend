<template>
  <div class="max-w-md mx-auto py-8">
    <h1 class="text-2xl font-bold mb-4">Add New Product</h1>
    <ProductForm v-model="product" :loading="loading" @submit="handleSubmit" />
    <p v-if="error" class="text-red-500 mt-4">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ProductForm from '@/components/ProductForm.vue'
import { medusaService } from '@/services/medusa'

const product = ref({ title: '', description: '', price: 0 })
const loading = ref(false)
const error = ref('')

async function handleSubmit() {
  loading.value = true
  error.value = ''
  try {
    const created = await medusaService.createProduct({
      title: product.value.title,
      description: product.value.description,
      price: product.value.price
    })
    if (!created) {
      error.value = 'Failed to create product.'
    } else {
      product.value = { title: '', description: '', price: 0 }
    }
  } catch (err) {
    error.value = err.message || 'Failed to create product.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
</style>
