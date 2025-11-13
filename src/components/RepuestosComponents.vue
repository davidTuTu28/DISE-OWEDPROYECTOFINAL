<template>
  <div class="repuestos-container">
   
    <div class="repuestos-header">
      <h2>Repuestos para tu carro</h2>
      <a href="#" class="ver-todo">Ver todo</a>
    </div>

   
    <div class="carousel">
     
      <button class="carousel-btn left" @click="prevSlide">&#10094;</button>

      <!-- Esto es lo que muestra las marcas -->
      <div class="carousel-track">
        <div
          v-for="(marca, index) in marcasMostradas"
          :key="index"
          class="marca-card"
        >
          <img :src="marca.logo" :alt="marca.nombre" />
        </div>
      </div>

    
      <button class="carousel-btn right" @click="nextSlide">&#10095;</button>
    </div>


<!-- No tocar el paginador -->
    <div class="paginador">
      <span
        v-for="(dot, index) in totalPaginas"
        :key="index"
        :class="{ activo: index === paginaActual }"
      ></span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";


const marcas = ref([
  { nombre: "Renault", logo: "https://car-logos.b-cdn.net/wp-content/uploads/2023/03/renault-logo-2021-present-scaled.webp" },
  { nombre: "Volkswagen", logo: "https://listcarbrands.com/wp-content/uploads/2015/10/Volkswagen-Logo.png" },
  { nombre: "Kia", logo: "https://upload.wikimedia.org/wikipedia/commons/1/13/Kia-logo.png" },
  { nombre: "Hyundai", logo: "https://logos-world.net/wp-content/uploads/2021/03/Hyundai-Emblem.png" },
  { nombre: "Nissan", logo: "https://alianzas.coomeva.com.co/wp-content/uploads/2025/07/nissan.png" },
  { nombre: "Suzuki", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Suzuki_logo_2025.svg/1024px-Suzuki_logo_2025.svg.png" },
  { nombre: "Isuzu", logo: "https://logoeps.com/wp-content/uploads/2016/05/Isuzu-logo.png" },
]);

// carrusel ojo no tocar jsjsj
const paginaActual = ref(0);
const itemsPorPagina = 6;

const totalPaginas = computed(() =>
  Math.ceil(marcas.value.length / itemsPorPagina)
);

const marcasMostradas = computed(() => {
  const inicio = paginaActual.value * itemsPorPagina;
  return marcas.value.slice(inicio, inicio + itemsPorPagina);
});

const nextSlide = () => {
  if (paginaActual.value < totalPaginas.value - 1) {
    paginaActual.value++;
  } else {
    paginaActual.value = 0; 
  }
};

const prevSlide = () => {
  if (paginaActual.value > 0) {
    paginaActual.value--;
  } else {
    paginaActual.value = totalPaginas.value - 1; 
  }
};
</script>

<style scoped>
.repuestos-container {
  max-width: 1200px;
  margin: 40px auto;
  text-align: center;
}

.repuestos-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.repuestos-header h2 {
  font-size: 1.5rem;
  font-weight: bold;
}

.ver-todo {
  color: #007bff;
  font-weight: bold;
  text-decoration: none;
}

.carousel {
  display: flex;
  align-items: center;
  position: relative;
}

.carousel-track {
  display: flex;
  gap: 20px;
  overflow: hidden;
  justify-content: center;
  flex-wrap: nowrap;
  width: 100%;
}

.marca-card {
  flex: 0 0 150px;
  height: 100px;
  border: 1px solid #ddd;
  border-radius: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: white;
}

.marca-card img {
  max-width: 100px;
  max-height: 60px;
  object-fit: contain;
}

.carousel-btn {
  background: white;
  border: 1px solid #ddd;
  border-radius: 50%;
  font-size: 1.5rem;
  width: 40px;
  height: 40px;
  cursor: pointer;
}

.carousel-btn.left {
  margin-right: 10px;
}

.carousel-btn.right {
  margin-left: 10px;
}

.paginador {
  margin-top: 10px;
}

.paginador span {
  display: inline-block;
  width: 10px;
  height: 10px;
  background: #ccc;
  margin: 0 5px;
  border-radius: 50%;
}

.paginador span.activo {
  background: #007bff;
}
</style>
