<template>
   <BannerComponents />
  <div class="sucursales-page">
    <h1 class="titulo">Nuestras Sucursales</h1>

    <div class="ciudades-tabs">
      <button
        v-for="ciudad in ciudades"
        :key="ciudad.nombre"
        :class="['ciudad-btn', { activo: ciudad.nombre === ciudadSeleccionada.nombre }]"
        @click="seleccionarCiudad(ciudad)"
      >
        {{ ciudad.nombre }}
      </button>
    </div>

    <div class="contenido-sucursales">
      
      <div class="lista-sucursales">
        <div
          v-for="(sucursal, index) in ciudadSeleccionada.sucursales"
          :key="index"
          class="sucursal-card"
        >
          <h3 class="sucursal-nombre">{{ sucursal.nombre }}</h3>
          <p class="sucursal-direccion">Dirección: {{ sucursal.direccion }}</p>
          <div class="sucursal-logos">
            <img
              v-for="(logo, i) in sucursal.logos"
              :key="i"
              :src="logo"
              alt="logo"
            />
          </div>
          <button class="btn-detalles">Más Detalles</button>
        </div>
      </div>

      
      <div class="mapa">
        <iframe
          :src="ciudadSeleccionada.mapa"
          width="100%"
          height="500"
          style="border:0;"
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
      
  </div>
   <footerComponents />
</template>

<script>
import BannerComponents from '@/components/BannerComponents.vue'
import footerComponents from '@/components/footerComponents.vue'
export default {
  name: "SucursalesView",
  components: {
    BannerComponents,
    footerComponents
  },
  data() {
    return {
      ciudadSeleccionada: {},
      ciudades: [
        {
          nombre: "BARRANQUILLA",
          mapa: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.9757734245083!2d-74.80281422603263!3d10.982291155978151!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8ef42d4b2b4c0b33%3A0xf2a78a32a00baf4b!2sCl.%2042%20%2338-87%2C%20Barranquilla%2C%20Atl%C3%A1ntico!5e0!3m2!1ses!2sco!4v1698710000000!5m2!1ses!2sco",
          sucursales: [
            {
              nombre: "IMPORTADORA CELESTE",
              direccion: "Carrera 38 N° 42 - 02",
              logos: [
                "https://upload.wikimedia.org/wikipedia/commons/9/9f/Suzuki_logo_2.svg",
                "https://upload.wikimedia.org/wikipedia/commons/1/13/Isuzu_logo.svg",
                "https://upload.wikimedia.org/wikipedia/commons/9/9b/ACDelco_logo.svg",
              ],
            },
            {
              nombre: "IMPORTADORA JAPÓN",
              direccion: "Cra. 38 #42-03",
              logos: [
                "https://upload.wikimedia.org/wikipedia/commons/3/3e/Mazda_logo_with_wordmark.png",
                "https://upload.wikimedia.org/wikipedia/commons/3/3e/Ford_logo_flat.svg",
              ],
            },
            {
              nombre: "KIMAUTOS",
              direccion: "Carrera 38 N° 43 - 37",
              logos: [
                "https://upload.wikimedia.org/wikipedia/commons/d/d4/Kia-logo.png",
                "https://upload.wikimedia.org/wikipedia/commons/3/3b/Nissan_logo.svg",
                "https://upload.wikimedia.org/wikipedia/commons/9/9d/Toyota_logo.svg",
              ],
            },
          ],
        },
        {
          nombre: "BOGOTÁ",
          mapa: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.978097!2d-74.0935!3d4.711!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f99e5a3c9b7c3%3A0x93dd4d39b3a5bb2f!2sBogot%C3%A1!5e0!3m2!1ses!2sco!4v1698710000000!5m2!1ses!2sco",
          sucursales: [
            {
              nombre: "IMPORTADORA ANDINA",
              direccion: "Calle 72 #15 - 24",
              logos: [
                "https://upload.wikimedia.org/wikipedia/commons/9/9d/Toyota_logo.svg",
                "https://upload.wikimedia.org/wikipedia/commons/4/47/Honda_logo.svg",
              ],
            },
          ],
        },
      ],
    };
  },
  mounted() {
    this.ciudadSeleccionada = this.ciudades[0]; // por defecto 
  },
  methods: {
    seleccionarCiudad(ciudad) {
      this.ciudadSeleccionada = ciudad;
    },
  },
};
</script>

<style scoped>
.sucursales-page {
  max-width: 1300px;
  margin: 0 auto;
  padding: 40px 20px;
  font-family: "Poppins", sans-serif;
}

.titulo {
  text-align: center;
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 30px;
  color: #0b2c6b;
}

.ciudades-tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-bottom: 30px;
}

.ciudad-btn {
  background: #e9eef7;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  color: #0b2c6b;
  font-weight: 600;
  transition: all 0.3s ease;
}

.ciudad-btn:hover,
.ciudad-btn.activo {
  background: #0b2c6b;
  color: white;
}

.contenido-sucursales {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 20px;
}

.lista-sucursales {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.sucursal-card {
  background: #fff;
  border-radius: 10px;
  padding: 15px 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.sucursal-nombre {
  color: #0b2c6b;
  font-size: 1.1rem;
  margin-bottom: 5px;
}

.sucursal-direccion {
  color: #444;
  font-size: 0.95rem;
  margin-bottom: 10px;
}

.sucursal-logos {
  display: flex;
  gap: 10px;
  align-items: center;
  margin-bottom: 10px;
}

.sucursal-logos img {
  height: 25px;
  object-fit: contain;
}

.btn-detalles {
  background: #2563eb;
  color: white;
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
}

.btn-detalles:hover {
  background: #1e4ed8;
}

.mapa iframe {
  width: 100%;
  border-radius: 10px;
}

@media (max-width: 900px) {
  .contenido-sucursales {
    grid-template-columns: 1fr;
  }
}
</style>
