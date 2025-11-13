<template>
  <div class="categoria-page">
    <BannerComponents />
    <div class="categoria-container">
     
      <BannerMotor />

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
import BannerMotor from '@/components/BannerMotor.vue'
export default {
  name: 'MotorView',
  components: {
    BannerComponents,
    BannerMotor,
    footerComponents
  },
  data() {
    return {
      productos: [
        {
          nombre: "Filtro de Aceite",
          marca: "Bosch",
          precio: "15.000",
          cantidad: 1,
          imagen: "https://www.pgfilters.com/wp-content/uploads/2023/02/What-is-the-Oil-Filters-Primary-Job_-1000x675-1.jpg",
        },
        {
          nombre: "Filtro de Aire",
          marca: "Mahle",
          precio: "22.000",
          cantidad: 1,
          imagen: "https://toyocar.com.co/wp-content/uploads/2021/02/FILTRO-AIRE-MOTOR-TX-2022.png",
        },
        {
          nombre: "Bujías Iridium",
          marca: "NGK",
          precio: "35.000",
          cantidad: 1,
          imagen: "https://http2.mlstatic.com/D_NQ_NP_900431-MCO83412985255_032025-O.webp",
        },
        {
          nombre: "Correa de Distribución",
          marca: "Gates",
          precio: "85.000",
          cantidad: 1,
          imagen: "https://noticias.pro.pvt.coches.com/wp-content/uploads/2019/03/Correa-de-Distribuci%C3%B3n-2.jpg",
        },
        {
          nombre: "Bomba de Agua",
          marca: "Hepu",
          precio: "45.000",
          cantidad: 1,
          imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxmgtiBRJ8Hc0jsbzH0H2K5BMCph79PJGpWQ&s",
        },
        {
          nombre: "Termostato",
          marca: "Wahler",
          precio: "18.000",
          cantidad: 1,
          imagen: "https://autolab.com.co/wp-content/uploads/Cuanto-dura-el-termostato-del-motor-scaled-1.jpg",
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
