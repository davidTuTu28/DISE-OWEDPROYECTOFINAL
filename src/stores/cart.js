import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])

  // 🛒 Total de ítems en el carrito
  const totalItems = computed(() => {
    return items.value.reduce((total, item) => total + item.cantidad, 0)
  })

  // 💰 Cálculo del total del carrito
  const totalPrice = computed(() => {
    return items.value.reduce((total, item) => {
      // Convertir precio a número, sea número o string
      let precioNumerico = 0

      if (typeof item.precio === 'number') {
        precioNumerico = item.precio
      } else if (typeof item.precio === 'string') {
        precioNumerico = parseFloat(
          item.precio
            .replace(/\./g, '')  // quitar puntos de miles
            .replace(',', '.')   // convertir coma a punto decimal
        )
      }

      // Si no se puede convertir, usar 0 para evitar NaN
      if (isNaN(precioNumerico)) precioNumerico = 0

      return total + (precioNumerico * item.cantidad)
    }, 0)
  })

  // ➕ Agregar producto al carrito
  function addToCart(producto) {
    const existingItem = items.value.find(item => item.nombre === producto.nombre)

    if (existingItem) {
      existingItem.cantidad += producto.cantidad
    } else {
      items.value.push({ ...producto })
    }
  }

  // ❌ Eliminar producto del carrito
  function removeFromCart(productName) {
    const index = items.value.findIndex(item => item.nombre === productName)
    if (index > -1) {
      items.value.splice(index, 1)
    }
  }

  // 🔁 Actualizar cantidad
  function updateQuantity(productName, newQuantity) {
    const item = items.value.find(item => item.nombre === productName)
    if (item && newQuantity > 0) {
      item.cantidad = newQuantity
    } else if (item && newQuantity <= 0) {
      removeFromCart(productName)
    }
  }

  // 🧹 Vaciar carrito
  function clearCart() {
    items.value = []
  }

  return {
    items,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
  }
})
