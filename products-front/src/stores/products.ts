import { defineStore } from 'pinia'
import axios from 'axios'

export interface Product {
  id: number
  name: string
  description: string
  price: number
  companyId: number
}

export interface CreateProductDto {
  name: string
  description: string
  price: number
  companyId: number
}

const API_BASE_URL = 'http://localhost:3000'

export const useProductsStore = defineStore('products', {
  state: () => ({
    products: [] as Product[],
    loading: false,
    error: null as string | null
  }),

  actions: {
    async fetchProducts() {
      this.loading = true
      this.error = null
      try {
        const response = await axios.get(`${API_BASE_URL}/products`)
        this.products = response.data
      } catch (error) {
        this.error = 'Error fetching products'
        console.error('Error fetching products:', error)
      } finally {
        this.loading = false
      }
    },

    async createProduct(productData: CreateProductDto) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.post(`${API_BASE_URL}/products`, productData)
        this.products.push(response.data)
        return response.data
      } catch (error) {
        this.error = 'Error creating product'
        console.error('Error creating product:', error)
        throw error
      } finally {
        this.loading = false
      }
    },

    async updateProduct(id: number, productData: Partial<CreateProductDto>) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.patch(`${API_BASE_URL}/products/${id}`, productData)
        const index = this.products.findIndex(p => p.id === id)
        if (index !== -1) {
          this.products[index] = response.data
        }
        return response.data
      } catch (error) {
        this.error = 'Error updating product'
        console.error('Error updating product:', error)
        throw error
      } finally {
        this.loading = false
      }
    },

    async deleteProduct(id: number) {
      this.loading = true
      this.error = null
      try {
        await axios.delete(`${API_BASE_URL}/products/${id}`)
        this.products = this.products.filter(p => p.id !== id)
      } catch (error) {
        this.error = 'Error deleting product'
        console.error('Error deleting product:', error)
        throw error
      } finally {
        this.loading = false
      }
    }
  }
})
