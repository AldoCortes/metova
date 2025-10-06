import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import axios from 'axios'
import { useProductsStore, type CreateProductDto } from './products'

// Mock axios
vi.mock('axios')
const mockedAxios = vi.mocked(axios)

describe('Products Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('should initialize with empty state', () => {
    const store = useProductsStore()
    
    expect(store.products).toEqual([])
    expect(store.loading).toBe(false)
    expect(store.error).toBe(null)
  })

  describe('fetchProducts', () => {
    it('should fetch products successfully', async () => {
      const mockProducts = [
        { id: 1, name: 'Product 1', description: 'Desc 1', price: 10.00, companyId: 1 },
        { id: 2, name: 'Product 2', description: 'Desc 2', price: 20.00, companyId: 2 }
      ]

      mockedAxios.get.mockResolvedValue({ data: mockProducts })

      const store = useProductsStore()
      await store.fetchProducts()

      expect(store.products).toEqual(mockProducts)
      expect(store.loading).toBe(false)
      expect(store.error).toBe(null)
      expect(mockedAxios.get).toHaveBeenCalledWith('http://localhost:3000/products')
    })

    it('should handle fetch products error', async () => {
      mockedAxios.get.mockRejectedValue(new Error('Network error'))

      const store = useProductsStore()
      await store.fetchProducts()

      expect(store.products).toEqual([])
      expect(store.loading).toBe(false)
      expect(store.error).toBe('Error fetching products')
    })

    it('should set loading state during fetch', async () => {
      mockedAxios.get.mockImplementation(() => new Promise(resolve => setTimeout(resolve, 100)))

      const store = useProductsStore()
      const fetchPromise = store.fetchProducts()

      expect(store.loading).toBe(true)

      await fetchPromise
      expect(store.loading).toBe(false)
    })
  })

  describe('createProduct', () => {
    it('should create product successfully', async () => {
      const newProduct = { id: 1, name: 'New Product', description: 'New Desc', price: 15.00, companyId: 1 }
      const createData: CreateProductDto = { name: 'New Product', description: 'New Desc', price: 15.00, companyId: 1 }

      mockedAxios.post.mockResolvedValue({ data: newProduct })

      const store = useProductsStore()
      const result = await store.createProduct(createData)

      expect(result).toEqual(newProduct)
      expect(store.loading).toBe(false)
      expect(store.error).toBe(null)
      expect(mockedAxios.post).toHaveBeenCalledWith('http://localhost:3000/products', createData)
    })

    it('should handle create product error', async () => {
      const createData: CreateProductDto = { name: 'New Product', description: 'New Desc', price: 15.00, companyId: 1 }
      mockedAxios.post.mockRejectedValue(new Error('Validation error'))

      const store = useProductsStore()

      await expect(store.createProduct(createData)).rejects.toThrow()
      expect(store.error).toBe('Error creating product')
      expect(store.loading).toBe(false)
    })
  })

  describe('updateProduct', () => {
    it('should update product successfully', async () => {
      const existingProduct = { id: 1, name: 'Original', description: 'Original Desc', price: 10.00, companyId: 1 }
      const updatedProduct = { ...existingProduct, name: 'Updated', price: 15.00 }
      const updateData = { name: 'Updated', price: 15.00 }

      mockedAxios.patch.mockResolvedValue({ data: updatedProduct })

      const store = useProductsStore()
      store.products = [existingProduct]

      const result = await store.updateProduct(1, updateData)

      expect(result).toEqual(updatedProduct)
      expect(store.products[0]).toEqual(updatedProduct)
      expect(store.loading).toBe(false)
      expect(store.error).toBe(null)
      expect(mockedAxios.patch).toHaveBeenCalledWith('http://localhost:3000/products/1', updateData)
    })

    it('should handle update product error', async () => {
      const updateData = { name: 'Updated' }
      mockedAxios.patch.mockRejectedValue(new Error('Not found'))

      const store = useProductsStore()

      await expect(store.updateProduct(1, updateData)).rejects.toThrow()
      expect(store.error).toBe('Error updating product')
      expect(store.loading).toBe(false)
    })
  })

  describe('deleteProduct', () => {
    it('should delete product successfully', async () => {
      const product = { id: 1, name: 'Product', description: 'Desc', price: 10.00, companyId: 1 }
      mockedAxios.delete.mockResolvedValue({})

      const store = useProductsStore()
      store.products = [product]

      await store.deleteProduct(1)

      expect(store.products).toEqual([])
      expect(store.loading).toBe(false)
      expect(store.error).toBe(null)
      expect(mockedAxios.delete).toHaveBeenCalledWith('http://localhost:3000/products/1')
    })

    it('should handle delete product error', async () => {
      mockedAxios.delete.mockRejectedValue(new Error('Not found'))

      const store = useProductsStore()

      await expect(store.deleteProduct(1)).rejects.toThrow()
      expect(store.error).toBe('Error deleting product')
      expect(store.loading).toBe(false)
    })
  })
})
