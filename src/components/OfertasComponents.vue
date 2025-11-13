<template>
  <div class="ofertas-container">
   
    <h2 class="titulo">OFERTAS:</h2>

    
    <div class="tabs">
      <button
        v-for="(categoria, index) in categorias"
        :key="index"
        :class="{ active: categoria === categoriaSeleccionada }"
        @click="categoriaSeleccionada = categoria"
      >
        {{ categoria }}
      </button>
    </div>

    <!-- Carrusel no tocar pq si se daña yaper -->
    <div class="carousel">
      <button class="carousel-btn left" @click="prevSlide">&#10094;</button>

      <div class="carousel-track" ref="carouselTrack">
        <div
          v-for="(producto, index) in productosFiltrados"
          :key="index"
          class="producto"
        >
          <img :src="producto.imagen" alt="Producto" class="producto-img" />
          <h3 class="producto-nombre">{{ producto.nombre }}</h3>
          <p class="producto-marca">{{ producto.marca }}</p>

          <p class="precio">
            <span class="precio-actual">${{ producto.precio }}</span>
            <span v-if="producto.descuento" class="precio-anterior">
              ${{ producto.descuento }}
            </span>
          </p>

          <div class="cantidad">
            <button @click="disminuir(producto)">-</button>
            <span>{{ producto.cantidad }}</span>
            <button @click="aumentar(producto)">+</button>
          </div>

          <button class="btn-añadir" @click="addToCart(producto)">Añadir al Carrito</button>
        </div>
      </div>

      <button class="carousel-btn right" @click="nextSlide">&#10095;</button>
    </div>
  </div>
</template>

<script>
import { useCartStore } from '@/stores/cart'

export default {
  name: "OfertasComponents",
  data() {
    return {
      categoriaSeleccionada: "Aceites",
      productos: [
        {
          nombre: "Aceite 10W30 SP CUAR",
          marca: "ACDelco",
          precio: "40.580",
          descuento: "45.689",
          cantidad: 1,
          categoria: "Aceites",
          imagen: "https://lubrialf.com/wp-content/uploads/2024/08/82.png",
        },
        {
          nombre: "Aceite Caja MEC-Trans 80W90",
          marca: "ACDelco",
          precio: "118.815",
          descuento: "132.017",
          cantidad: 1,
          categoria: "Aceites",
          imagen: "https://iasociadas.vteximg.com.br/arquivos/ids/184500-427-427/52135394-_2.jpg?v=638799754082500000",
        },
        {
          nombre: "Grasa Premium Litio",
          marca: "ACDelco",
          precio: "27.490",
          descuento: "30.544",
          cantidad: 1,
          categoria: "Aceites",
          imagen: "https://ar.moovelub.com/mobil/grasa-para-automovil/images/00000000308.png",
        },
        {
          nombre: "Aceite 5W30 Cuarto",
          marca: "Motorcraft",
          precio: "37.639",
          descuento: "41.021",
          cantidad: 1,
          categoria: "Aceites",
          imagen: "https://autopla1.b-cdn.net/wp-content/uploads/2020/10/5w30-xe-Mobil-1.jpg",
        },
        {
          nombre: "Refrigerante Verde Concentrado",
          marca: "Prestone",
          precio: "25.000",
          descuento: "30.000",
          cantidad: 1,
          categoria: "Refrigerantes",
          imagen: "https://http2.mlstatic.com/D_NQ_NP_762706-MCO46155718687_052021-O.webp",
        },
        {
          nombre: "Refrigerante Terpel Estandar",
          marca: "Prestone",
          precio: "50.000",
          descuento: "100.000",
          cantidad: 1,
          categoria: "Refrigerantes",
          imagen: "https://www.terpel.com/var/site/storage/images/_aliases/lubricant/5/3/2/5/5235-2-esl-CO/8a91f34a2e63-Group-6.png",
        },
        {
          nombre: "Refrigerante de Motor RUDSON",
          marca: "Prestone",
          precio: "35.000",
          descuento: "80.000",
          cantidad: 1,
          categoria: "Refrigerantes",
          imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzpmYw4vjOp8fYkOYs5A3qUrQSzNoYzneO4A&s",
        },
        {
          nombre: "Refrigerante Rojo Concentrado",
          marca: "Prestone",
          precio: "15.000",
          descuento: "30.000",
          cantidad: 1,
          categoria: "Refrigerantes",
          imagen: "https://euroliquidos.com/wp-content/uploads/2018/12/22272-Refrigente-Rojo-x-5lt-Front-Nueva-Imagen-Pagina-web-PNG.png",
        },
        
        {
          nombre: "Amortiguador Delantero",
          marca: "Monroe",
          precio: "150.000",
          descuento: "180.000",
          cantidad: 1,
          categoria: "Amortiguadores",
          imagen: "https://aldauto.co/wp-content/uploads/2024/09/81.png",
        },
        {
          nombre: "Amortiguador Trasero",
          marca: "Monroe",
          precio: "150.000",
          descuento: "180.000",
          cantidad: 1,
          categoria: "Amortiguadores",
          imagen: "https://autopla1.b-cdn.net/wp-content/uploads/2020/09/DSA42240046_3_d01pjr.png",
        },
        {
          nombre: "Amortiguador Alto rendimiento",
          marca: "Monroe",
          precio: "150.000",
          descuento: "180.000",
          cantidad: 1,
          categoria: "Amortiguadores",
          imagen: "https://www.central4x4offroad.com/wp-content/uploads/2023/10/F.2-1.png",
        },
        {
          nombre: "Amortiguador Delantero",
          marca: "Monroe",
          precio: "150.000",
          descuento: "180.000",
          cantidad: 1,
          categoria: "Amortiguadores",
          imagen: "https://aldauto.co/wp-content/uploads/2024/09/81.png",
        },
      ],
      carouselTrack: null,
    };
  },
  computed: {
    categorias() {
      return ["Refrigerantes", "Aceites", "Amortiguadores"];
    },
    productosFiltrados() {
      return this.productos.filter((p) => p.categoria === this.categoriaSeleccionada);
    },
    cartStore() {
      return useCartStore();
    },
  },
  mounted() {
    this.carouselTrack = this.$refs.carouselTrack;
  },
  methods: {
    aumentar(producto) {
      producto.cantidad++;
    },
    disminuir(producto) {
      if (producto.cantidad > 1) producto.cantidad--;
    },
    nextSlide() {
      if (this.carouselTrack) {
        this.carouselTrack.scrollLeft += this.carouselTrack.clientWidth;
      }
    },
    prevSlide() {
      if (this.carouselTrack) {
        this.carouselTrack.scrollLeft -= this.carouselTrack.clientWidth;
      }
    },
    addToCart(producto) {
      this.cartStore.addToCart(producto);
    },
  },
};
</script>

<style scoped>
.ofertas-container {
  text-align: center;
  margin: 20px auto;
  padding: 20px;
  max-width: 1200px;
}

.titulo {
  font-size: 1.5rem;
  margin-bottom: 20px;
}

.tabs {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-bottom: 25px;
}

.tabs button {
  padding: 8px 20px;
  border: 1px solid #007bff;
  background: white;
  color: #007bff;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
}

.tabs button.active {
  background: #007bff;
  color: white;
}

.carousel {
  display: flex;
  align-items: center;
  position: relative;
}

.carousel-track {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  scroll-behavior: smooth;
  padding: 10px;
}

.producto {
  background: white;
  border: 1px solid #eee;
  border-radius: 10px;
  padding: 15px;
  width: 200px;
  text-align: center;
}

.producto-img {
  max-width: 100%;
  height: 150px;
  object-fit: contain;
}

.producto-nombre {
  font-size: 14px;
  margin: 10px 0;
}

.producto-marca {
  color: #777;
  font-size: 13px;
}

.precio {
  margin: 10px 0;
}

.precio-actual {
  font-weight: bold;
  color: #28a745;
}

.precio-anterior {
  text-decoration: line-through;
  color: #888;
  font-size: 13px;
  margin-left: 5px;
}

.cantidad {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 10px;
}

.cantidad button {
  border: none;
  background: #007bff;
  color: white;
  font-size: 18px;
  width: 30px;
  height: 30px;
  border-radius: 5px;
  cursor: pointer;
}

.carousel-btn {
  background: rgba(0, 0, 0, 0.2);
  border: none;
  color: white;
  font-size: 2rem;
  cursor: pointer;
  padding: 5px 10px;
}

.btn-añadir {
  background: #2563eb;
  color: white;
  font-size: 13px;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  border: none;
  margin-top: 10px;
  width: 100%;
}
.btn-añadir:hover {
  background: #1d4ed8;
}
</style>
