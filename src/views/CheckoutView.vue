<template>
  <div class="checkout-page">
    <BannerComponents />
    <div class="checkout-container">
      <h1 class="checkout-title">Finalizar Compra</h1>

      <div v-if="cartStore.items.length === 0" class="empty-cart">
        <h2>Tu carrito está vacío</h2>
        <p>No hay productos en tu carrito para procesar.</p>
        <router-link to="/" class="btn-continue">Continuar Comprando</router-link>
      </div>

      <div v-else class="checkout-content">
        <div class="checkout-grid">
          <!-- Resumen del pedido -->
          <div class="order-summary">
            <h2>Resumen del Pedido</h2>
            <div class="order-items">
              <div
                v-for="item in cartStore.items"
                :key="item.nombre"
                class="order-item"
              >
                <img :src="item.imagen" :alt="item.nombre" class="item-image" />
                <div class="item-details">
                  <h4>{{ item.nombre }}</h4>
                  <p class="item-brand">{{ item.marca }}</p>
                  <p class="item-price">$ {{ Number(item.precio).toLocaleString('es-CO') }} x {{ item.cantidad }}</p>

                </div>
                <div class="item-total">
  <strong>$ {{ (Number(item.precio) * item.cantidad).toLocaleString('es-CO') }}</strong>
</div>

              </div>
            </div>

            <div class="order-total">
              <div class="total-row">
                <span>Subtotal:</span>
                <span>${{ cartStore.totalPrice.toLocaleString() }}</span>
              </div>
              <div class="total-row">
                <span>Envío:</span>
                <span>Gratis</span>
              </div>
              <div class="total-row final">
                <span><strong>Total:</strong></span>
                <span><strong>${{ cartStore.totalPrice.toLocaleString() }}</strong></span>
              </div>
            </div>
          </div>

          <!-- Formulario de checkout -->
          <div class="checkout-form">
            <h2>Información de Envío</h2>
            <form @submit.prevent="handleCheckout">
              <div class="form-row">
                <div class="form-group">
                  <label for="firstName">Nombre</label>
                  <input
                    type="text"
                    id="firstName"
                    v-model="form.firstName"
                    required
                    placeholder="Tu nombre"
                  />
                </div>
                <div class="form-group">
                  <label for="lastName">Apellido</label>
                  <input
                    type="text"
                    id="lastName"
                    v-model="form.lastName"
                    required
                    placeholder="Tu apellido"
                  />
                </div>
              </div>

              <div class="form-group">
                <label for="email">Correo Electrónico</label>
                <input
                  type="email"
                  id="email"
                  v-model="form.email"
                  required
                  placeholder="tu@email.com"
                />
              </div>

              <div class="form-group">
                <label for="phone">Teléfono</label>
                <input
                  type="tel"
                  id="phone"
                  v-model="form.phone"
                  required
                  placeholder="+57 300 123 4567"
                />
              </div>

              <div class="form-group">
                <label for="address">Dirección</label>
                <input
                  type="text"
                  id="address"
                  v-model="form.address"
                  required
                  placeholder="Calle, número, barrio"
                />
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="city">Ciudad</label>
                  <input
                    type="text"
                    id="city"
                    v-model="form.city"
                    required
                    placeholder="Tu ciudad"
                  />
                </div>
                <div class="form-group">
                  <label for="postalCode">Código Postal</label>
                  <input
                    type="text"
                    id="postalCode"
                    v-model="form.postalCode"
                    placeholder="Código postal (opcional)"
                  />
                </div>
              </div>

              <div class="form-group">
                <label for="notes">Notas del pedido (opcional)</label>
                <textarea
                  id="notes"
                  v-model="form.notes"
                  placeholder="Instrucciones especiales para el envío..."
                  rows="3"
                ></textarea>
              </div>

              <h3>Método de Pago</h3>
              <div class="payment-methods">
                <label class="payment-option">
                  <input type="radio" v-model="form.paymentMethod" value="card" />
                  <span class="payment-label">
                    <i class="fas fa-credit-card"></i>
                    Tarjeta de Crédito/Débito
                  </span>
                </label>
                <label class="payment-option">
                  <input type="radio" v-model="form.paymentMethod" value="transfer" />
                  <span class="payment-label">
                    <i class="fas fa-university"></i>
                    Transferencia Bancaria
                  </span>
                </label>
                <label class="payment-option">
                  <input type="radio" v-model="form.paymentMethod" value="cash" />
                  <span class="payment-label">
                    <i class="fas fa-money-bill-wave"></i>
                    Pago Contra Entrega
                  </span>
                </label>
              </div>

              <button type="submit" class="btn-checkout" :disabled="loading">
                {{ loading ? 'Procesando...' : 'Confirmar Pedido' }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
    <footerComponents />
  </div>
</template>

<script>
import BannerComponents from '@/components/BannerComponents.vue'
import footerComponents from '@/components/footerComponents.vue'
import { useCartStore } from '@/stores/cart'
import emailjs from 'emailjs-com' 

export default {
  name: 'CheckoutView',
  components: {
    BannerComponents,
    footerComponents
  },
  data() {
    return {
      form: {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        postalCode: '',
        notes: '',
        paymentMethod: 'cash'
      },
      loading: false
    };
  },
  computed: {
    cartStore() {
      return useCartStore();
    },
  },
 methods: {
  async handleCheckout() {
    this.loading = true;

    try {
      // Simular procesamiento del pedido
      await new Promise(resolve => setTimeout(resolve, 2000));

      // 🔹 Datos que se enviarán al correo (deben coincidir con tus variables en EmailJS)
      const templateParams = {
        firstName: this.form.firstName,
        lastName: this.form.lastName,
        email: this.form.email,
        address: this.form.address,
        city: this.form.city,
      };

      // 🔹 Envío real del correo
      await emailjs.send(
        'service_nboo5c9',     // 👉 reemplaza con tu Service ID
        'template_if4jbmp',    // 👉 reemplaza con tu Template ID
        templateParams,
        'oTqtyk9_fdD57Iw2l'      // 👉 reemplaza con tu Public Key
      );

      alert('¡Pedido procesado exitosamente! Te enviamos un correo de confirmación.');

      // Limpiar carrito después del pedido
      this.cartStore.clearCart();

      // Redirigir a la página principal
      this.$router.push('/');
    } catch (error) {
      console.error('Error al enviar correo:', error);
      alert('Error al procesar el pedido o enviar el correo.');
    } finally {
      this.loading = false;
    }
  },
},
};

</script>

<style scoped>
.checkout-page {
  min-height: 100vh;
  background: #f8f9fa;
}

.checkout-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.checkout-title {
  text-align: center;
  color: #333;
  font-size: 2.5rem;
  margin-bottom: 30px;
}

.empty-cart {
  text-align: center;
  background: white;
  padding: 60px 40px;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  max-width: 500px;
  margin: 0 auto;
}

.empty-cart h2 {
  color: #666;
  margin-bottom: 15px;
}

.empty-cart p {
  color: #888;
  margin-bottom: 30px;
}

.btn-continue {
  display: inline-block;
  background: #2563eb;
  color: white;
  padding: 12px 30px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
  transition: background 0.3s;
}

.btn-continue:hover {
  background: #1d4ed8;
}

.checkout-content {
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.checkout-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}

.order-summary h2,
.checkout-form h2 {
  color: #333;
  margin-bottom: 20px;
  font-size: 1.5rem;
}

.order-items {
  margin-bottom: 30px;
}

.order-item {
  display: flex;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
}

.order-item:last-child {
  border-bottom: none;
}

.item-image {
  width: 60px;
  height: 60px;
  object-fit: contain;
  margin-right: 15px;
}

.item-details h4 {
  margin: 0 0 5px 0;
  color: #333;
  font-size: 16px;
}

.item-brand {
  color: #777;
  font-size: 14px;
  margin: 0 0 5px 0;
}

.item-price {
  color: #666;
  font-size: 14px;
  margin: 0;
}

.item-total {
  margin-left: auto;
  font-size: 16px;
  color: #333;
}

.order-total {
  border-top: 2px solid #eee;
  padding-top: 20px;
}

.total-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 16px;
}

.total-row.final {
  font-size: 18px;
  color: #2563eb;
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.checkout-form h3 {
  color: #333;
  margin: 30px 0 15px 0;
  font-size: 1.3rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: #555;
  font-weight: 500;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 12px 15px;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.form-group textarea {
  resize: vertical;
  min-height: 80px;
}

.payment-methods {
  margin-bottom: 30px;
}

.payment-option {
  display: block;
  margin-bottom: 10px;
  cursor: pointer;
}

.payment-option input {
  margin-right: 10px;
}

.payment-label {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 500;
  color: #555;
}

.payment-label i {
  color: #2563eb;
  width: 20px;
}

.btn-checkout {
  width: 100%;
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  color: white;
  border: none;
  padding: 18px;
  border-radius: 8px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.btn-checkout:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(37, 99, 235, 0.4);
}

.btn-checkout:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .checkout-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .checkout-title {
    font-size: 2rem;
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
