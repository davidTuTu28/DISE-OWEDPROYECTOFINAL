<template>
  <div class="baterias-container">
    <div class="banner">
      <img src="@/assets/bateria.png" alt="Baterías Bosch" class="banner-img" />
      <button class="btn-compra">¡COMPRA AQUÍ!</button>
    </div>

    <div class="productos">
      <div v-for="(bateria, index) in baterias" :key="index" class="card">
        <div class="etiqueta oferta">12% OFF</div>
        <div class="etiqueta envio">Envío GRATIS</div>

        <img :src="bateria.imagen" :alt="bateria.marca" class="img-bateria" />

        <h3 class="marca">{{ bateria.marca }}</h3>
        <p class="descripcion">{{ bateria.descripcion }}</p>

        <p class="precio">
  ${{ bateria.precio ? bateria.precio.toLocaleString('es-CO') : '0' }}
</p>
<p class="precio-anterior">
  ${{ bateria.precioAnterior ? bateria.precioAnterior.toLocaleString('es-CO') : '' }}
</p>

        <div class="acciones">
          <div class="cantidad">
            <button @click="disminuirCantidad(index)">-</button>
            <span>{{ bateria.cantidad }}</span>
            <button @click="aumentarCantidad(index)">+</button>
          </div>
          <button class="btn-añadir" @click="addToCart(bateria)">Añadir al Carrito</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from "vue";
import banner1 from "@/assets/bateria1.png";
import banner2 from "@/assets/bateria2.png";
import banner3 from "@/assets/bateria3.png";
import { useCartStore } from '@/stores/cart'

const baterias = reactive([
  {
    marca: "BOSCH",
    descripcion: "Batería Bosch Caja 34, Ca 1200, Cca 570 Polaridad Derecha",
    precio: 611841,
    precioAnterior: 679023,
    cantidad: 1,
    imagen: banner1,
  },
  {
    marca: "BOSCH",
    descripcion: "Batería Bosch Caja 31, Ca 1250, Cca 750 Tipo Tornillo",
    precio: 625493,
    precioAnterior: 694092,
    cantidad: 1,
    imagen: banner2,
  },
  {
    marca: "BOSCH",
    descripcion: "Batería Para Isuzu NPR 2003",
    precio: 635163,
    precioAnterior: 705736,
    cantidad: 1,
    imagen: banner3,
  },
]);

const cartStore = useCartStore()

function aumentarCantidad(index) {
  baterias[index].cantidad++;
}
function disminuirCantidad(index) {
  if (baterias[index].cantidad > 1) {
    baterias[index].cantidad--;
  }
}

function addToCart(bateria) {
  cartStore.addToCart(bateria)
}
</script>

<style scoped>
.baterias-container {
  display: grid;
  grid-template-columns: 1fr 3fr;
  gap: 20px;
  padding: 20px;
  background: white;
}


.banner {
  position: relative;
}
.banner-img {
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  width: 100%;
}
.btn-compra {
  position: absolute;
  bottom: 20px;
  left: 20px;
  background: #facc15;
  color: black;
  font-weight: bold;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
}
.btn-compra:hover {
  background: #eab308;
}


.productos {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  padding-bottom: 10px;
}
.card {
  position: relative;
  min-width: 250px;
  background: white;
  border: 1px solid #eee;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  transition: 0.2s;
}
.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}


.etiqueta {
  position: absolute;
  top: 10px;
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: bold;
}
.oferta {
  left: 10px;
  background: #facc15;
  color: black;
}
.envio {
  right: 10px;
  background: #22c55e;
  color: white;
}


.img-bateria {
  width: 100%;
  height: 140px;
  object-fit: contain;
  margin-bottom: 10px;
}


.marca {
  font-size: 14px;
  font-weight: bold;
  color: #1d4ed8;
  text-transform: uppercase;
  margin-bottom: 4px;
}
.descripcion {
  font-size: 13px;
  color: #555;
  margin-bottom: 8px;
}
.precio {
  font-size: 16px;
  font-weight: bold;
  color: #1d4ed8;
}
.precio-anterior {
  font-size: 13px;
  color: #888;
  text-decoration: line-through;
  margin-bottom: 12px;
}


.acciones {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.cantidad {
  display: flex;
  align-items: center;
  border: 1px solid #ddd;
  border-radius: 6px;
}
.cantidad button {
  padding: 4px 10px;
  font-size: 16px;
  font-weight: bold;
  background: none;
  border: none;
  cursor: pointer;
}
.cantidad span {
  padding: 0 10px;
}
.btn-añadir {
  background: #2563eb;
  color: white;
  font-size: 13px;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
}
.btn-añadir:hover {
  background: #1d4ed8;
}
</style>
