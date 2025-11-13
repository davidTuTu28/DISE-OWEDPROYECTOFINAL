<template>
  <div class="categoria-page">
    <BannerComponents />
    <div class="categoria-container">
      <BannerDireccion />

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
import BannerDireccion from '@/components/BannerDireccion.vue';
import footerComponents from '@/components/footerComponents.vue'
import { useCartStore } from '@/stores/cart'


export default {
  name: 'DireccionSuspensionView',
  components: {
    BannerComponents,
    BannerDireccion,
    footerComponents
  },
  data() {
    return {
      productos: [
        {
          nombre: "Amortiguador Delantero",
          marca: "Monroe",
          precio: "150.000",
          cantidad: 1,
          imagen: "https://http2.mlstatic.com/D_NQ_NP_728513-MCO81246563580_122024-O.webp",
        },
        {
          nombre: "Brazos de Control",
          marca: "TRW",
          precio: "85.000",
          cantidad: 1,
          imagen: "https://autolab.com.co/wp-content/uploads/2023/02/rotula.jpg",
        },
        {
          nombre: "Rótula",
          marca: "SKF",
          precio: "45.000",
          cantidad: 1,
          imagen: "https://www.carico-auto.com/eimages/CAR_2023_news6598846_173708_2945_868540.png",
        },
        {
          nombre: "Caja de Dirección",
          marca: "ZF",
          precio: "350.000",
          cantidad: 1,
          imagen: "https://cdn2.hubspot.net/hubfs/500845/Im%C3%A1genes_Post/Julio%202017/caja-direccion.jpg",
        },
        {
          nombre: "Terminal de Dirección",
          marca: "Moog",
          precio: "25.000",
          cantidad: 1,
          imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxjfXim2KcLlvY0UL7kuwApaG1G37BDQpvBQ&s",
        },
        {
          nombre: "Resorte Helicoidal",
          marca: "Lesjofors",
          precio: "95.000",
          cantidad: 1,
          imagen: "https://i.shgcdn.com/8935c161-fb44-4d29-90fb-fcaf16ff9502/-/format/auto/-/preview/3000x3000/-/quality/lighter/",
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
