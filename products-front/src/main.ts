import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import './style.css'
import App from './App.vue'
import ProductsList from './components/ProductsList.vue'
import ProductForm from './components/ProductForm.vue'

const routes = [
  { path: '/', component: ProductsList },
  { path: '/create', component: ProductForm },
  { path: '/edit/:id', component: ProductForm, props: true }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const pinia = createPinia()
const app = createApp(App)

app.use(pinia)
app.use(router)
app.mount('#app')
