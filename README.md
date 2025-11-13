# 🚗 Autos-Proyecto - E-commerce de Repuestos Automotrices

Un sitio web de e-commerce completo para la venta de repuestos y accesorios automotrices, desarrollado con Vue.js 3, Vue Router y Pinia.

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Instalación y Configuración](#-instalación-y-configuración)
- [Sistema de Routing](#-sistema-de-routing)
- [Sistema de Carrito de Compras](#-sistema-de-carrito-de-compras)
- [Componentes Principales](#-componentes-principales)
- [Vistas del Proyecto](#-vistas-del-proyecto)
- [Uso del Proyecto](#-uso-del-proyecto)
- [Funcionalidades](#-funcionalidades)

## ✨ Características

- 🛒 **Carrito de compras global** con persistencia de estado
- 🧭 **Sistema de navegación completo** con Vue Router
- 📱 **Diseño responsive** y moderno
- 🎨 **Interfaz intuitiva** con componentes reutilizables
- 🔄 **Estado global** gestionado con Pinia
- 📦 **Categorización de productos** por tipo de repuesto
- 💳 **Sistema de checkout** completo
- 🔐 **Página de autenticación** de usuarios

## 🛠 Tecnologías Utilizadas

- **Vue.js 3** - Framework principal para la interfaz de usuario
- **Vue Router 4** - Sistema de routing para navegación SPA
- **Pinia** - Gestión de estado global
- **JavaScript (ES6+)** - Lenguaje de programación
- **HTML5 & CSS3** - Estructura y estilos
- **Vite** - Herramienta de desarrollo y build

## 📁 Estructura del Proyecto

```
src/
├── components/           # Componentes reutilizables
│   ├── BannerComponents.vue      # Header con navegación y carrito
│   ├── BannerimagenComponents.vue # Banner de imagen principal
│   ├── OfertasComponents.vue     # Carrusel de ofertas
│   ├── RepuestosComponents.vue   # Componente de repuestos
│   ├── BateriasComponents.vue    # Componente de baterías
│   └── footerComponents.vue      # Footer del sitio
├── views/               # Páginas/Vistas principales
│   ├── HomeView.vue              # Página principal
│   ├── LubricantesView.vue       # Categoría Lubricantes
│   ├── MotorView.vue             # Categoría Motor
│   ├── DireccionSuspensionView.vue # Categoría Dirección y Suspensión
│   ├── CarroceriaView.vue        # Categoría Carrocería
│   ├── LoginView.vue             # Página de login
│   └── CheckoutView.vue          # Página de checkout
├── stores/              # Gestión de estado con Pinia
│   └── cart.js                   # Store del carrito de compras
├── router.js            # Configuración de rutas
├── App.vue              # Componente raíz
└── main.js              # Punto de entrada de la aplicación
```

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

### Instalación

1. **Clona el repositorio:**
   ```bash
   git clone <url-del-repositorio>
   cd autos-proyecto
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Instala Pinia (si no está incluido):**
   ```bash
   npm install pinia
   ```

4. **Ejecuta el servidor de desarrollo:**
   ```bash
   npm run serve
   ```

5. **Abre tu navegador en:** `http://localhost:8080`

## 🧭 Sistema de Routing

El proyecto utiliza Vue Router 4 para manejar la navegación entre diferentes páginas. La configuración se encuentra en `src/router.js`.

### Rutas Disponibles

| Ruta | Componente | Descripción |
|------|------------|-------------|
| `/` | HomeView | Página principal con todos los componentes |
| `/lubricantes` | LubricantesView | Productos de lubricantes |
| `/motor` | MotorView | Repuestos de motor |
| `/direccion-suspension` | DireccionSuspensionView | Dirección y suspensión |
| `/carroceria` | CarroceriaView | Carrocería y accesorios |
| `/login` | LoginView | Formulario de autenticación |
| `/checkout` | CheckoutView | Proceso de compra |

### Navegación

- **Menú desplegable** en el header para categorías
- **Botón Login** para acceder al formulario de autenticación
- **Carrito de compras** con enlace directo al checkout
- **Router Links** para navegación programática

## 🛒 Sistema de Carrito de Compras

Implementado con Pinia para gestión de estado global y persistencia.

### Funcionalidades del Carrito

- ✅ **Agregar productos** con cantidad seleccionada
- ✅ **Remover productos** individualmente
- ✅ **Actualizar cantidades** (+ / -)
- ✅ **Cálculo automático de totales**
- ✅ **Contador de items** en el header
- ✅ **Dropdown del carrito** con vista previa
- ✅ **Persistencia** entre navegaciones
- ✅ **Limpieza completa** después del checkout

### Store del Carrito (`src/stores/cart.js`)

```javascript
// Funciones principales:
- addToCart(producto)     // Agregar producto
- removeFromCart(nombre)  // Remover producto
- updateQuantity(nombre, cantidad) // Actualizar cantidad
- clearCart()             // Limpiar carrito

// Propiedades computadas:
- totalItems              // Número total de items
- totalPrice              // Precio total
```

## 🧩 Componentes Principales

### 1. BannerComponents.vue
**Ubicación:** `src/components/BannerComponents.vue`

**Funcionalidades:**
- Logo de la empresa
- Menú desplegable con categorías
- Botón de Login
- Carrito de compras con contador
- Dropdown del carrito con productos

**Props:** Ninguno
**Emite:** Ninguno (usa store global)

### 2. OfertasComponents.vue
**Ubicación:** `src/components/OfertasComponents.vue`

**Funcionalidades:**
- Carrusel de productos en oferta
- Filtros por categoría (Aceites, Refrigerantes, Amortiguadores)
- Controles de cantidad
- Botones "Añadir al Carrito"

**Categorías disponibles:**
- Aceites
- Refrigerantes
- Amortiguadores

### 3. BateriasComponents.vue
**Ubicación:** `src/components/BateriasComponents.vue`

**Funcionalidades:**
- Banner promocional de baterías Bosch
- Grid de productos de baterías
- Etiquetas de descuento y envío gratis
- Controles de cantidad
- Integración con carrito

### 4. RepuestosComponents.vue
**Ubicación:** `src/components/RepuestosComponents.vue`

**Funcionalidades:**
- Sección de repuestos destacados
- Categorías de productos
- Enlaces a páginas específicas

## 📄 Vistas del Proyecto

### HomeView.vue
**Contenido:** Todos los componentes principales en una sola página
- BannerComponents
- BannerimagenComponents
- OfertasComponents
- RepuestosComponents
- BateriasComponents
- footerComponents

### Vistas de Categorías
Cada vista de categoría (`LubricantesView`, `MotorView`, etc.) contiene:
- BannerComponents (header)
- Contenido específico de la categoría
- footerComponents

### LoginView.vue
**Funcionalidades:**
- Formulario de email y contraseña
- Validación básica (demo: admin@example.com / 123456)
- Redirección automática al login exitoso
- Mensajes de error/éxito

### CheckoutView.vue
**Funcionalidades:**
- Resumen del pedido con productos
- Formulario de información de envío
- Métodos de pago (Tarjeta, Transferencia, Pago contra entrega)
- Cálculo de totales
- Simulación de procesamiento de pedido

## 🎯 Uso del Proyecto

### Para Usuarios

1. **Navegación por Categorías:**
   - Haz click en "Menú ▾" en el header
   - Selecciona la categoría deseada
   - Explora los productos disponibles

2. **Agregar Productos al Carrito:**
   - Selecciona la cantidad deseada
   - Haz click en "Añadir al Carrito"
   - El contador en el header se actualizará

3. **Ver y Gestionar Carrito:**
   - Haz click en el ícono del carrito (🛒)
   - Revisa los productos agregados
   - Modifica cantidades o remueve productos
   - Haz click en "Proceder al Pago"

4. **Proceso de Compra:**
   - Completa el formulario de envío
   - Selecciona método de pago
   - Confirma el pedido

### Para Desarrolladores

#### Agregar Nuevos Productos

1. **En componentes de ofertas:**
   ```javascript
   productos: [
     {
       nombre: "Nuevo Producto",
       marca: "Marca",
       precio: "100.000",
       descuento: "120.000", // opcional
       cantidad: 1,
       categoria: "Categoria",
       imagen: "url-de-imagen"
     }
   ]
   ```

2. **En vistas de categorías:**
   - Agrega productos al array `productos` en el componente
   - Asegúrate de incluir todas las propiedades requeridas

#### Agregar Nuevas Categorías

1. **Crear nueva vista:**
   ```bash
   # Crear archivo en src/views/
   touch NuevaCategoriaView.vue
   ```

2. **Actualizar router.js:**
   ```javascript
   import NuevaCategoriaView from './views/NuevaCategoriaView.vue'

   const routes = [
     // ... rutas existentes
     {
       path: '/nueva-categoria',
       name: 'NuevaCategoria',
       component: NuevaCategoriaView
     }
   ]
   ```

3. **Actualizar BannerComponents.vue:**
   ```html
   <li><router-link to="/nueva-categoria">Nueva Categoría</router-link></li>
   ```

## 🔧 Funcionalidades

### Carrito de Compras
- **Persistencia:** Los productos permanecen en el carrito entre sesiones
- **Cálculos automáticos:** Subtotal, envío, total
- **Validaciones:** Cantidades mínimas y máximas
- **Feedback visual:** Contador en header, dropdown informativo

### Navegación
- **SPA (Single Page Application):** Carga rápida entre páginas
- **Historial del navegador:** Botones atrás/adelante funcionan
- **URLs amigables:** Rutas descriptivas (/lubricantes, /motor, etc.)

### Responsive Design
- **Mobile-first:** Optimizado para dispositivos móviles
- **Breakpoints:** Adaptable a tablets y desktop
- **Componentes flexibles:** Grid y flexbox para layouts dinámicos

### Formularios
- **Validación:** Campos requeridos y formatos correctos
- **Feedback:** Mensajes de éxito/error
- **UX mejorada:** Estados de carga y confirmaciones

## 📝 Notas Técnicas

### Convenciones de Nombres
- **Componentes:** PascalCase (Ej: `BannerComponents.vue`)
- **Vistas:** PascalCase + View (Ej: `HomeView.vue`)
- **Archivos:** kebab-case para rutas (Ej: `direccion-suspension`)

### Estilos
- **Scoped CSS:** Estilos encapsulados por componente
- **Variables CSS:** Para colores y espaciados consistentes
- **Flexbox/Grid:** Para layouts responsivos

### Estado Global
- **Pinia stores:** Para estado complejo y persistente
- **Reactivity:** Actualizaciones automáticas en la UI
- **Performance:** Solo re-renderiza componentes afectados

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Para soporte técnico o preguntas sobre el proyecto, por favor contacta al equipo de desarrollo.

---

**Desarrollado con ❤️ para la comunidad automotriz**
# PROYECTODISE-OWED
