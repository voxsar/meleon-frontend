<template>
  <form @submit.prevent="submit" class="space-y-4">
    <div>
      <label class="block text-sm font-medium text-gray-700">Title</label>
      <input v-model="localProduct.title" type="text" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm" placeholder="Product title" />
    </div>
    <div>
      <label class="block text-sm font-medium text-gray-700">Description</label>
      <textarea v-model="localProduct.description" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm" placeholder="Description"></textarea>
    </div>
    <div>
      <label class="block text-sm font-medium text-gray-700">Price</label>
      <input v-model.number="localProduct.price" type="number" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm" placeholder="0" />
    </div>
    <button type="submit" class="w-full bg-blue-600 text-white py-2 rounded-md" :disabled="loading">
      <span v-if="loading">Saving...</span>
      <span v-else>Create</span>
    </button>
  </form>
</template>

<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    required: true
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'submit'])

const localProduct = reactive({ ...props.modelValue })

watch(localProduct, (val) => emit('update:modelValue', val), { deep: true })

function submit() {
  emit('submit')
}
</script>

<style scoped>
</style>
