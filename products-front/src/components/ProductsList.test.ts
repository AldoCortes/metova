import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import ProductsList from './ProductsList.vue'
import { useProductsStore } from '../stores/products'

// Mock the products store
vi.mock('../stores/products', () => ({
  useProductsStore: vi.fn()
}))

const mockProductsStore = {
  products: [],
  loading: false,
  error: null,
  fetchProducts: vi.fn(),
  deleteProduct: vi.fn()
}

describe('ProductsList', () => {
  let router: any

  beforeEach(() => {
    setActivePinia(createPinia())
    vi.mocked(useProductsStore).mockReturnValue(mockProductsStore)
    
    router = createRouter({
      history: createWebHistory(),
      routes: [
        { path: '/', component: ProductsList },
        { path: '/create', component: { template: '<div>Create</div>' } },
        { path: '/edit/:id', component: { template: '<div>Edit</div>' } }
      ]
    })

    // Reset mock
    vi.clearAllMocks()
  })

  it('should render correctly with no products', async () => {
    mockProductsStore.products = []
    mockProductsStore.loading = false
    mockProductsStore.error = null

    const wrapper = mount(ProductsList, {
      global: {
        plugins: [router]
      }
    })

    expect(wrapper.find('h2').text()).toBe('Products List')
    expect(wrapper.find('.empty').text()).toBe('No products found.')
    expect(mockProductsStore.fetchProducts).toHaveBeenCalled()
  })

  it('should render loading state', async () => {
    mockProductsStore.products = []
    mockProductsStore.loading = true
    mockProductsStore.error = null

    const wrapper = mount(ProductsList, {
      global: {
        plugins: [router]
      }
    })

    expect(wrapper.find('.loading').text()).toBe('Loading products...')
  })

  it('should render error state', async () => {
    mockProductsStore.products = []
    mockProductsStore.loading = false
    mockProductsStore.error = 'Network error'

    const wrapper = mount(ProductsList, {
      global: {
        plugins: [router]
      }
    })

    expect(wrapper.find('.error').text()).toBe('Network error')
  })

  it('should render products list', async () => {
    const mockProducts = [
      { id: 1, name: 'Product 1', description: 'Description 1', price: 10.00, companyId: 1 },
      { id: 2, name: 'Product 2', description: 'Description 2', price: 20.00, companyId: 2 }
    ]

    mockProductsStore.products = mockProducts
    mockProductsStore.loading = false
    mockProductsStore.error = null

    const wrapper = mount(ProductsList, {
      global: {
        plugins: [router]
      }
    })

    const productCards = wrapper.findAll('.product-card')
    expect(productCards).toHaveLength(2)

    // Check first product
    expect(productCards[0].find('h3').text()).toBe('Product 1')
    expect(productCards[0].find('.product-description').text()).toBe('Description 1')
    expect(productCards[0].find('.price').text()).toBe('$10.00')
    expect(productCards[0].find('.company').text()).toBe('Company ID: 1')

    // Check second product
    expect(productCards[1].find('h3').text()).toBe('Product 2')
    expect(productCards[1].find('.product-description').text()).toBe('Description 2')
    expect(productCards[1].find('.price').text()).toBe('$20.00')
    expect(productCards[1].find('.company').text()).toBe('Company ID: 2')
  })

  it('should handle delete product with confirmation', async () => {
    const mockProducts = [
      { id: 1, name: 'Product 1', description: 'Description 1', price: 10.00, companyId: 1 }
    ]

    mockProductsStore.products = mockProducts
    mockProductsStore.loading = false
    mockProductsStore.error = null

    // Mock window.confirm
    const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(true)

    const wrapper = mount(ProductsList, {
      global: {
        plugins: [router]
      }
    })

    const deleteButton = wrapper.find('.btn-danger')
    await deleteButton.trigger('click')

    expect(confirmSpy).toHaveBeenCalledWith('Are you sure you want to delete this product?')
    expect(mockProductsStore.deleteProduct).toHaveBeenCalledWith(1)

    confirmSpy.mockRestore()
  })

  it('should not delete product when confirmation is cancelled', async () => {
    const mockProducts = [
      { id: 1, name: 'Product 1', description: 'Description 1', price: 10.00, companyId: 1 }
    ]

    mockProductsStore.products = mockProducts
    mockProductsStore.loading = false
    mockProductsStore.error = null

    // Mock window.confirm to return false
    const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(false)

    const wrapper = mount(ProductsList, {
      global: {
        plugins: [router]
      }
    })

    const deleteButton = wrapper.find('.btn-danger')
    await deleteButton.trigger('click')

    expect(confirmSpy).toHaveBeenCalledWith('Are you sure you want to delete this product?')
    expect(mockProductsStore.deleteProduct).not.toHaveBeenCalled()

    confirmSpy.mockRestore()
  })

  it('should have correct navigation links', async () => {
    mockProductsStore.products = []
    mockProductsStore.loading = false
    mockProductsStore.error = null

    const wrapper = mount(ProductsList, {
      global: {
        plugins: [router]
      }
    })

    const addButton = wrapper.find('.btn-primary')
    expect(addButton.text()).toBe('Add New Product')
  })
})
