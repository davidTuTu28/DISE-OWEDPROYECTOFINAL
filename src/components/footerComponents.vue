<template>
  <footer class="footer">
    <div class="footer-container">
     
      <div class="footer-section">
        <h3>Sobre nosotros</h3>
        <ul>
          <li><a href="#">¿Quiénes somos?</a></li>
          <li><a href="#">Preguntas frecuentes Placetopay</a></li>
          <li><a href="#">Misión Visión</a></li>
          <li><a href="#">Política de Calidad</a></li>
          <li><a href="#">Nuestras tiendas</a></li>
          <li><a href="#">Valores Corporativos</a></li>
          <li><a href="#">Términos y condiciones</a></li>
          <li><a href="#">Trabaja con nosotros</a></li>
          <li><a href="#">Convenios</a></li>
        </ul>
      </div>

      
      <div class="footer-section">
        <h3>Categorías</h3>
        <ul>
          <li><a href="#">Baterías</a></li>
          <li><a href="#">Dirección y suspensión</a></li>
          <li><a href="#">Frenado</a></li>
          <li><a href="#">Kit Clutch</a></li>
          <li><a href="#">Lubricación</a></li>
        </ul>
      </div>

     
      <div class="footer-section">
        <h3>Servicio al cliente</h3>
        <ul>
          <li><a href="#">PQR</a></li>
          <li>📞 +57 314 554 5991</li>
          <li>📧 ventadigital@iasociadas.com</li>
          <li><a href="#">Línea ética</a></li>
        </ul>
      </div>

     
      <div class="footer-section">
        <h3>Suscríbete para más promociones y descuentos</h3>
        <div class="subscribe">
          <input type="email" placeholder="Correo electrónico" />
          <button>Suscribirme</button>
        </div>
      </div>
    </div>

 
    <div class="footer-bottom">
      <p>Medios de pago: VISA | MasterCard | PSE</p>
      <p>Diseñado por: EL PRIMO Y EL YORBI</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background-color: #001f4d; 
  color: #fff;
  padding: 2rem 1rem 1rem;
  font-size: 14px;
}

.footer-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2rem;
  margin-bottom: 1.5rem;
}

.footer-section h3 {
  font-size: 16px;
  margin-bottom: 0.8rem;
  font-weight: bold;
}

.footer-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-section ul li {
  margin-bottom: 0.4rem;
}

.footer-section ul li a {
  color: #fff;
  text-decoration: none;
}

.footer-section ul li a:hover {
  text-decoration: underline;
}

.subscribe {
  display: flex;
  gap: 0.5rem;
}

.subscribe input {
  flex: 1;
  padding: 0.5rem;
  border: none;
  border-radius: 4px;
}

.subscribe button {
  background: #007bff;
  border: none;
  color: #fff;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
}

.subscribe button:hover {
  background: #0056b3;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: 1rem;
  text-align: center;
  font-size: 13px;
}
</style>
