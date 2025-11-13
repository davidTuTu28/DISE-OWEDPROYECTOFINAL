<template>
  <div class="banner-lubricantes">
    <div class="banner-contenido">
      <div class="banner-texto">
        <p class="ruta">IMA/ Categorías / CARRO</p>
        <h1>DIRECCION Y SUSPENSION</h1>
      </div>
      <div class="banner-imagen">
        <img
          src="https://png.pngtree.com/png-vector/20250321/ourmid/pngtree-car-suspension-system-png-image_15823589.png"
          alt="Aceites banner"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.banner-lubricantes {
  background: linear-gradient(90deg, #003b7a 0%, #007bff 100%);
  color: white;
  padding: 40px 0;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}

.banner-contenido {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1200px;
  width: 100%;
  padding: 0 20px;
}

.banner-texto {
  flex: 1;
}

.ruta {
  font-size: 14px;
  color: #cce0ff;
  margin-bottom: 10px;
}

.banner-texto h1 {
  font-size: 2.5rem;
  font-weight: bold;
  letter-spacing: 2px;
}

.banner-imagen img {
  height: 160px;
  object-fit: contain;
  margin-left: 40px;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.4));
}
</style>
