<template>
  <div class="categoria-page">
    <BannerComponents />
    <div class="categoria-container">
    <BannerLubricantes />

      <div class="productos-grid">
        <div
          v-for="producto in productos"
          :key="producto.nombre"
          class="producto-card"
        >
          <img :src="producto.imagen" :alt="producto.nombre" class="producto-img" />
          <h3 class="producto-nombre">{{ producto.nombre }}</h3>
          <p class="producto-marca">{{ producto.marca }}</p>
          <p class="producto-precio">${{ producto.precio }}</p>
          <div class="cantidad-controls">
            <button @click="disminuirCantidad(producto)">-</button>
            <span>{{ producto.cantidad }}</span>
            <button @click="aumentarCantidad(producto)">+</button>
          </div>
          <button class="btn-agregar" @click="addToCart(producto)">Añadir al Carrito</button>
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
import BannerLubricantes from '@/components/BannerLubricantes.vue'


export default {
  name: 'LubricantesView',
  components: {
    BannerComponents,
    BannerLubricantes,
    footerComponents
  },
  data() {
    return {
      productos: [
        {
          nombre: "Aceite 10W30 SP CUAR",
          marca: "ACDelco",
          precio: "40.580",
          cantidad: 1,
          imagen: "https://lubrialf.com/wp-content/uploads/2024/08/82.png",
        },
        {
          nombre: "Aceite 5W30 Cuarto",
          marca: "Motorcraft",
          precio: "37.639",
          cantidad: 1,
          imagen: "https://autopla1.b-cdn.net/wp-content/uploads/2020/10/5w30-xe-Mobil-1.jpg",
        },
        {
          nombre: "Aceite Caja MEC-Trans 80W90",
          marca: "ACDelco",
          precio: "118.815",
          cantidad: 1,
          imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWGQlaoQjB3_5v60BqqKlSv1aiK8YURVXf9g&s",
        },
        {
          nombre: "Grasa Premium Litio",
          marca: "ACDelco",
          precio: "27.490",
          cantidad: 1,
          imagen: "https://ar.moovelub.com/mobil/grasa-para-automovil/images/00000000308.png",
        },
        {
          nombre: "Aceite Hidráulico ATF",
          marca: "Castrol",
          precio: "45.000",
          cantidad: 1,
          imagen: "https://media.falabella.com/sodimacCO/705452/public",
        },
        {
          nombre: "Refrigerante Concentrado",
          marca: "Prestone",
          precio: "25.000",
          cantidad: 1,
          imagen: "https://tienda.heroesdeltimon.com/cdn/shop/files/REFRIGERANTE-COMPLEAT-ES-PG-CONCENTRADO-CC2830.jpg?v=1703726794",
        },
      ],
    };
  },
  computed: {
    cartStore() {
      return useCartStore();
    },
  },
  methods: {
    aumentarCantidad(producto) {
      producto.cantidad++;
    },
    disminuirCantidad(producto) {
      if (producto.cantidad > 1) producto.cantidad--;
    },
    addToCart(producto) {
      this.cartStore.addToCart(producto);
    },
  },
};
</script>

<style scoped>
.categoria-page {
  min-height: 100vh;
}

.categoria-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.categoria-titulo {
  font-size: 2.5rem;
  color: #333;
  text-align: center;
  margin-bottom: 10px;
}

.categoria-descripcion {
  text-align: center;
  color: #666;
  font-size: 1.1rem;
  margin-bottom: 40px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.productos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 30px;
}

.producto-card {
  background: white;
  border: 1px solid #eee;
  border-radius: 10px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.producto-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.producto-img {
  max-width: 100%;
  height: 150px;
  object-fit: contain;
  margin-bottom: 15px;
}

.producto-nombre {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
}

.producto-marca {
  color: #777;
  font-size: 14px;
  margin-bottom: 10px;
}

.producto-precio {
  font-size: 18px;
  font-weight: bold;
  color: #28a745;
  margin-bottom: 15px;
}

.cantidad-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-bottom: 15px;
}

.cantidad-controls button {
  border: none;
  background: #007bff;
  color: white;
  font-size: 18px;
  width: 30px;
  height: 30px;
  border-radius: 5px;
  cursor: pointer;
}

.btn-agregar {
  background: #2563eb;
  color: white;
  font-size: 14px;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  border: none;
  width: 100%;
  font-weight: bold;
}

.btn-agregar:hover {
  background: #1d4ed8;
}
</style>
