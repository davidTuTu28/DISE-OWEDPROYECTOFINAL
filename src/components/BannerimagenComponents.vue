<template>
  <div class="banner-container">
    <!-- Carrusel no tocar ojo  -->
    <div class="carousel">
      <div
        class="carousel-inner"
        :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
      >
        <div v-for="(image, index) in images" :key="index" class="carousel-item">
          <img :src="image" alt="Banner" />
        </div>
      </div>

     
      <button class="carousel-btn left" @click="prevSlide">&#10094;</button>
      <button class="carousel-btn right" @click="nextSlide">&#10095;</button>
    </div>

    <!-- Puntos  que dice la cantidad de imagenes -->
    <div class="indicators">
      <span
        v-for="(image, index) in images"
        :key="index"
        :class="{ active: index === currentIndex }"
        @click="goToSlide(index)"
      ></span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";


import banner1 from "../assets/banner1.png";
import banner2 from "../assets/banner2.png";
import banner3 from "../assets/banner3.png";

const images = [banner1, banner2, banner3];

const currentIndex = ref(0);
let interval = null;

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % images.length;
};

const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + images.length) % images.length;
};

const goToSlide = (index) => {
  currentIndex.value = index;
};

// Cambio automático cada 5 segundos poner cambiar el 5 si quieres poner mas segundos j
onMounted(() => {
  interval = setInterval(nextSlide, 5000);
});

onBeforeUnmount(() => {
  clearInterval(interval);
});
</script>

<style scoped>
.banner-container {
  position: relative;
  width: 100%;
  margin: 0;        
  overflow: hidden;
}

.carousel {
  position: relative;
  width: 100%;
  height: 450px;
  overflow: hidden;
}

.carousel-inner {
  display: flex;
  transition: transform 0.5s ease-in-out;
  width: 100%;
}

.carousel-item {
  min-width: 100%;
   display: flex;
  justify-content: center; 
  align-items: center;    
}

.carousel-item img {
    width: 100%;         
  height: 100%;       
  object-fit: cover;   
  display: block;
}

.carousel-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.4);
  color: white;
  border: none;
  font-size: 2rem;
  padding: 10px;
  cursor: pointer;
  z-index: 10;
}

.carousel-btn.left {
  left: 10px;
}

.carousel-btn.right {
  right: 10px;
}

.indicators {
  position: absolute;
  bottom: 15px;
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 8px;
}

.indicators span {
  width: 12px;
  height: 12px;
  background: white;
  border-radius: 50%;
  opacity: 0.6;
  cursor: pointer;
}

.indicators span.active {
  opacity: 1;
  background: #007bff;
}
</style>
