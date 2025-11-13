<template>
  <header class="banner">
    <div class="top-bar">
     
      <router-link to="/" class="logo-link">
        <img src="@/assets/logo.png" alt="Logo" class="logo" />
        <span class="brand-text">Importadoras Asociadas</span>
      </router-link>

      
      <nav class="nav">
        <button class="menu-btn" @click="toggleMenu">
          <i class="fas fa-bars"></i> Menú
        </button>
        <ul class="nav-list">
          <li><router-link to="/lubricantes" class="nav-item">ACEITES</router-link></li>
          <li><router-link to="/motor" class="nav-item">MOTOR</router-link></li>
          <li><router-link to="/direccion-suspension" class="nav-item">DIRECCIÓN Y SUSPENSIÓN</router-link></li>
          <li><router-link to="/carroceria" class="nav-item">UBICACIÓN</router-link></li>
        </ul>
      </nav>

      
      <div class="search-container">
        <input v-model="searchQuery" type="text" placeholder="Buscar" class="search-input" />
        <button class="search-btn"><i class="fas fa-search"></i></button>
      </div>

     
      <div class="icons">
       
        <div class="user-section">
          <button
            v-if="!isLoggedIn"
            class="icon-btn login-btn"
            @click="goToLogin"
            title="Iniciar sesión"
          >
            😀
          </button>
          <button
            v-else
            class="icon-btn logout-btn"
            @click="logout"
            title="Cerrar sesión"
          >
            🚪
          </button>
        </div>

        
        <div class="cart-container">
          <button class="icon-btn cart-btn" @click="toggleCart" title="Carrito de compras">
            🛒
            <span v-if="cartStore.totalItems > 0" class="cart-count">{{ cartStore.totalItems }}</span>
          </button>

          <div v-show="showCart" class="cart-dropdown">
            <h4>🛍️ Carrito de Compras</h4>

            <div v-if="cartStore.items.length === 0" class="empty-cart">
              Tu carrito está vacío 😢
            </div>

            <div v-else class="cart-items">
              <div v-for="item in cartStore.items" :key="item.nombre" class="cart-item">
                <img :src="item.imagen" :alt="item.nombre" class="cart-item-img" />
                <div class="cart-item-info">
                  <h5>{{ item.nombre }}</h5>
                  <p class="marca">{{ item.marca }}</p>
                  <p class="cantidad">x{{ item.cantidad }}</p>
                  <p class="precio">${{ item.precio }}</p>
                </div>
                <button @click="cartStore.removeFromCart(item.nombre)" class="remove-btn">×</button>
              </div>
            </div>

            <div v-if="cartStore.items.length > 0" class="cart-footer">
              <div class="cart-total">
                <strong>Total:</strong> ${{ cartStore.totalPrice.toLocaleString() }}
              </div>
              <router-link to="/checkout" class="checkout-btn">
                Proceder al Pago 💳
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
import { useCartStore } from '@/stores/cart'

export default {
  name: "BannerComponents",
  data() {
    return {
      menuAbierto: false,
      showCart: false,
      searchQuery: '',
      isLoggedIn: localStorage.getItem('isLoggedIn') === 'true'
    };
  },
  computed: {
    cartStore() {
      return useCartStore();
    },
  },
  mounted() {
    //  Detecta cambios de sesión automáticamente
    window.addEventListener('storage', () => {
      this.isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    });
  },
  methods: {
    toggleMenu() {
      this.menuAbierto = !this.menuAbierto;
    },
    toggleCart() {
      this.showCart = !this.showCart;
    },
    goToLogin() {
      if (!this.isLoggedIn) {
        this.$router.push('/login');
      } else {
        alert('⚠️ Ya has iniciado sesión. Cierra sesión primero.');
      }
    },
    logout() {
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('loggedUser');
      this.isLoggedIn = false;
      this.$router.push('/');
      alert('👋 Has cerrado sesión.');
    }
  }
};
</script>

<style scoped>

.banner {
  background-color: #eef1f5;
  padding: 10px 20px;
  border-bottom: 1px solid #d0d4da;
}
.icon-btn {
  background: none;
  border: none;
  font-size: 22px;
  cursor: pointer;
  margin-left: 12px;
  transition: transform 0.2s ease, color 0.2s;
}
.icon-btn:hover {
  transform: scale(1.15);
}
.login-btn {
  color: #2196f3;
}
.logout-btn {
  color: #e53935;
}
.cart-btn {
  color: #4caf50;
}
.cart-count {
  background-color: red;
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 12px;
  position: absolute;
  margin-left: -10px;
}
.icon-btn {
  background: none;
  border: none;
  font-size: 22px;
  cursor: pointer;
  margin-left: 12px;
  transition: transform 0.2s ease, color 0.2s;
}
.icon-btn:hover {
  transform: scale(1.15);
}
.login-btn {
  color: #2196f3;
}
.logout-btn {
  color: #e53935;
}
.cart-btn {
  color: #4caf50;
}
.cart-count {
  background-color: red;
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 12px;
  position: absolute;
  margin-left: -10px;
}

.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
}


.logo-link {
  display: flex;
  align-items: center;
  text-decoration: none;
}

.logo {
  height: 45px;
  margin-right: 10px;
}

.brand-text {
  font-weight: 600;
  color: #1b2a49;
}


.nav {
  display: flex;
  align-items: center;
  gap: 10px;
}

.menu-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  background: none;
  border: 1px solid #d0d4da;
  color: #1b2a49;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
}

.nav-list {
  display: flex;
  gap: 8px;
  list-style: none;
  margin: 0;
}

.nav-item {
  background-color: #e7e8e9;
  border-radius: 6px;
  padding: 8px 12px;
  text-decoration: none;
  color: #1b2a49;
  font-weight: 700;
  font-size: 14px;
  transition: 0.2s;
}

.nav-item:hover,
.nav-item.router-link-active {
  background-color: #2a66d4;
  color: #fff;
}

.search-container {
  display: flex;
  align-items: center;
  background-color: white;
  border-radius: 6px;
  border: 1px solid #cfd4dc;
  overflow: hidden;
  width: 250px;
}

.search-input {
  flex: 1;
  border: none;
  padding: 8px 10px;
  font-size: 14px;
}

.search-input:focus {
  outline: none;
}

.search-btn {
  background-color: #2a66d4;
  color: white;
  border: none;
  padding: 8px 12px;
  cursor: pointer;
}


.icons {
  display: flex;
  align-items: center;
  gap: 10px;
}

.icon-btn {
  width: 36px;
  height: 36px;
  background-color: white;
  border: 1px solid #cfd4dc;
  border-radius: 6px;
  color: #2a66d4;
  cursor: pointer;
  transition: 0.2s;
}

.icon-btn:hover {
  background-color: #eaf0ff;
}


.cart-container {
  position: relative;
}

.cart-count {
  position: absolute;
  top: -5px;
  right: -5px;
  background: #dc3545;
  color: white;
  border-radius: 50%;
  font-size: 11px;
  padding: 2px 5px;
}


.cart-dropdown {
  position: absolute;
  top: 45px;
  right: 0;
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  width: 320px;
  z-index: 100;
  padding: 12px;
  display: flex;
  flex-direction: column;
}

.cart-dropdown h4 {
  margin: 0 0 10px;
  font-size: 16px;
  color: #1b2a49;
  text-align: center;
}


.cart-items {
  max-height: 260px; 
  overflow-y: auto;
  padding-right: 5px;
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid #ececec;
  padding: 8px 0;
}

.cart-item-img {
  width: 45px;
  height: 45px;
  object-fit: contain;
  border-radius: 6px;
  background-color: #f9f9f9;
}

.cart-item-info {
  flex: 1;
  font-size: 13px;
}

.cart-item-info h5 {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: #1b2a49;
}

.cart-item-info .marca {
  font-size: 12px;
  color: #555;
}

.cart-item-info .cantidad {
  color: #444;
  font-weight: 500;
}

.cart-item-info .precio {
  color: #2a66d4;
  font-weight: 600;
}

.remove-btn {
  background: none;
  border: none;
  font-size: 18px;
  color: #dc3545;
  cursor: pointer;
}


.cart-footer {
  border-top: 1px solid #ddd;
  padding-top: 10px;
  margin-top: 10px;
}

.cart-total {
  text-align: right;
  margin-bottom: 10px;
  font-weight: 600;
  color: #1b2a49;
}

.checkout-btn {
  display: block;
  text-align: center;
  background-color: #2a66d4;
  color: white;
  padding: 8px 0;
  border-radius: 6px;
  font-weight: 600;
  text-decoration: none;
}

.checkout-btn:hover {
  background-color: #1e4da5;
}

.empty-cart {
  text-align: center;
  color: #666;
  padding: 20px 0;
  font-size: 14px;
}
</style>
