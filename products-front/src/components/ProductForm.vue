<template>
  <div class="product-form">
    <div class="form-header">
      <h2>{{ isEditing ? 'Edit Product' : 'Add New Product' }}</h2>
      <router-link to="/" class="btn btn-secondary">Back to List</router-link>
    </div>

    <form @submit.prevent="handleSubmit" class="form">
      <div class="form-group">
        <label for="name">Product Name *</label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          required
          class="form-control"
          :class="{ 'error': errors.name }"
          placeholder="Enter product name"
        />
        <span v-if="errors.name" class="error-message">{{ errors.name }}</span>
      </div>

      <div class="form-group">
        <label for="description">Description *</label>
        <textarea
          id="description"
          v-model="form.description"
          required
          class="form-control"
          :class="{ 'error': errors.description }"
          placeholder="Enter product description"
          rows="4"
        ></textarea>
        <span v-if="errors.description" class="error-message">{{ errors.description }}</span>
      </div>

      <div class="form-group">
        <label for="price">Price *</label>
        <input
          id="price"
          v-model.number="form.price"
          type="number"
          step="0.01"
          min="0"
          required
          class="form-control"
          :class="{ 'error': errors.price }"
          placeholder="0.00"
        />
        <span v-if="errors.price" class="error-message">{{ errors.price }}</span>
      </div>

      <div class="form-group">
        <label for="companyId">Company ID *</label>
        <input
          id="companyId"
          v-model.number="form.companyId"
          type="number"
          min="1"
          required
          class="form-control"
          :class="{ 'error': errors.companyId }"
          placeholder="Enter company ID"
        />
        <span v-if="errors.companyId" class="error-message">{{ errors.companyId }}</span>
      </div>

      <div class="form-actions">
        <button type="submit" class="btn btn-primary" :disabled="loading">
          {{ loading ? 'Saving...' : (isEditing ? 'Update Product' : 'Create Product') }}
        </button>
        <router-link to="/" class="btn btn-secondary">Cancel</router-link>
      </div>
    </form>

    <div v-if="error" class="error-alert">
      {{ error }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useProductsStore, type CreateProductDto } from '../stores/products'

const router = useRouter()
const route = useRoute()
const productsStore = useProductsStore()

const { loading, error } = productsStore

const isEditing = computed(() => !!route.params.id)
const productId = computed(() => Number(route.params.id))

const form = reactive({
  name: '',
  description: '',
  price: 0,
  companyId: 1
})

const errors = reactive({
  name: '',
  description: '',
  price: '',
  companyId: ''
})

onMounted(async () => {
  if (isEditing.value) {
    await productsStore.fetchProducts()
    const product = productsStore.products.find(p => p.id === productId.value)
    if (product) {
      form.name = product.name
      form.description = product.description
      form.price = product.price
      form.companyId = product.companyId
    }
  }
})

const validateForm = (): boolean => {
  // Reset errors
  Object.keys(errors).forEach(key => {
    errors[key as keyof typeof errors] = ''
  })

  let isValid = true

  if (!form.name.trim()) {
    errors.name = 'Product name is required'
    isValid = false
  }

  if (!form.description.trim()) {
    errors.description = 'Product description is required'
    isValid = false
  }

  if (form.price <= 0) {
    errors.price = 'Price must be greater than 0'
    isValid = false
  }

  if (form.companyId <= 0) {
    errors.companyId = 'Company ID must be greater than 0'
    isValid = false
  }

  return isValid
}

const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }

  const productData: CreateProductDto = {
    name: form.name.trim(),
    description: form.description.trim(),
    price: form.price,
    companyId: form.companyId
  }

  try {
    if (isEditing.value) {
      await productsStore.updateProduct(productId.value, productData)
    } else {
      await productsStore.createProduct(productData)
    }
    router.push('/')
  } catch (error) {
    console.error('Error saving product:', error)
  }
}
</script>

<style scoped>
.product-form {
  max-width: 600px;
  margin: 0 auto;
  padding: 1rem;
}

.form-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.form-header h2 {
  margin: 0;
  color: #2c3e50;
}

.form {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #2c3e50;
}

.form-control {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.form-control:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
}

.form-control.error {
  border-color: #e74c3c;
}

.error-message {
  display: block;
  color: #e74c3c;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  text-decoration: none;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
  display: inline-block;
  text-align: center;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-primary {
  background-color: #3498db;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: #2980b9;
}

.btn-secondary {
  background-color: #95a5a6;
  color: white;
}

.btn-secondary:hover {
  background-color: #7f8c8d;
}

.error-alert {
  background-color: #f8d7da;
  color: #721c24;
  padding: 1rem;
  border-radius: 4px;
  margin-top: 1rem;
  border: 1px solid #f5c6cb;
}

textarea.form-control {
  resize: vertical;
  min-height: 100px;
}
</style>
