<template>
  <div class="categorias-container">
    <h2 class="titulo">Nuestras categorías</h2>

    <div class="carrusel-wrapper">
      <button class="btn-nav" @click="scrollIzquierda">‹</button>

      <div class="carrusel" ref="carruselRef">
        <div
          v-for="(cat, index) in categorias"
          :key="index"
          class="categoria-card"
        >
          <img :src="cat.imagen" :alt="cat.nombre" class="categoria-img" />
          <div class="categoria-overlay">
            <h3>{{ cat.nombre }}</h3>
          </div>
        </div>
      </div>

      <button class="btn-nav" @click="scrollDerecha">›</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";


import filtracion from "@/assets/filtracion.png";
import correas from "@/assets/correas.png";
import caja from "@/assets/caja.png";
import motor from "@/assets/motor.png";
import direccion from "@/assets/direccion.png";

//  array variabl
const categorias = ref([
  { nombre: "", imagen: filtracion },
  { nombre: "", imagen: correas },
  { nombre: "", imagen: caja },
  { nombre: "", imagen: motor },
  { nombre: "", imagen: direccion },
]);

const carruselRef = ref(null);

const scrollDerecha = () => {
  if (carruselRef.value)
    carruselRef.value.scrollBy({ left: 300, behavior: "smooth" });
};

const scrollIzquierda = () => {
  if (carruselRef.value)
    carruselRef.value.scrollBy({ left: -300, behavior: "smooth" });
};
</script>
<style scoped>
.categorias-container {
  text-align: center;
  padding: 2rem 0;
  max-width: 1300px;
  margin: 0 auto;
}

.titulo {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 2rem;
  color: #1e3a8a;
  text-align: left;
}


.carrusel-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}


.carrusel {
  display: flex;
  overflow-x: auto;
  scroll-behavior: smooth;
  gap: 1.5rem;
  padding: 1rem;
  scrollbar-width: none;
}

.carrusel::-webkit-scrollbar {
  display: none;
}


.categoria-card {
  position: relative;
  flex: 0 0 auto;
  width: 350px; /*  Más grande */
  height: 550px; /*  Más alto */
  border-radius: 20px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.4s ease, box-shadow 0.4s ease;
  background: #f8fafc;
}

.categoria-card:hover {
  transform: scale(1.07);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.25);
}


.categoria-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.categoria-card:hover .categoria-img {
  transform: scale(1.1);
}


.categoria-overlay {
  position: absolute;
  bottom: 0;
  width: 100%;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.65));
  color: white;
  padding: 1rem 0.5rem;
  text-align: center;
  font-weight: 600;
  font-size: 1.2rem;
  letter-spacing: 0.5px;
}


.btn-nav {
  background-color: #ffffff;
  border: 2px solid #1e3a8a;
  border-radius: 50%;
  font-size: 2rem;
  color: #1e3a8a;
  width: 50px;
  height: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.15);
}

.btn-nav:hover {
  background-color: #1e3a8a;
  color: white;
  transform: scale(1.1);
}
</style>

