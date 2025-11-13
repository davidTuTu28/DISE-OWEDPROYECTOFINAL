<template>
  <div class="login-page">
    <BannerComponents />

    <div class="login-container">
      <div class="login-form">
        <h1 class="login-title">
          {{ isRegister ? 'Crear Cuenta' : 'Iniciar Sesión' }}
        </h1>

        
        <div v-if="isLoggedIn" class="already-logged">
          <p>Ya has iniciado sesión ✅</p>
          <router-link to="/" class="btn-home">Volver al inicio</router-link>
        </div>

        
        <form v-else @submit.prevent="isRegister ? handleRegister() : handleLogin()">
          <div v-if="isRegister" class="form-group">
            <label for="name">Nombre</label>
            <input
              type="text"
              id="name"
              v-model="form.name"
              required
              placeholder="Tu nombre"
            />
          </div>

          <div class="form-group">
            <label for="email">Correo Electrónico</label>
            <input
              type="email"
              id="email"
              v-model="form.email"
              required
              placeholder="tu@email.com"
            />
          </div>

          <div class="form-group">
            <label for="password">Contraseña</label>
            <input
              type="password"
              id="password"
              v-model="form.password"
              required
              placeholder="Tu contraseña"
            />
          </div>

          <button type="submit" class="btn-login" :disabled="loading">
            {{ loading ? 'Procesando...' : (isRegister ? 'Registrarse' : 'Iniciar Sesión') }}
          </button>
        </form>

        <div class="login-footer" v-if="!isLoggedIn">
          <p v-if="!isRegister">
            ¿No tienes cuenta?
            <a href="#" @click.prevent="toggleMode">Regístrate aquí</a>
          </p>
          <p v-else>
            ¿Ya tienes cuenta?
            <a href="#" @click.prevent="toggleMode">Inicia sesión aquí</a>
          </p>
        </div>

        <div
          v-if="message"
          class="message"
          :class="{ error: message.type === 'error', success: message.type === 'success' }"
        >
          {{ message.text }}
        </div>
      </div>
    </div>

    <footerComponents />
  </div>
</template>

<script>
import BannerComponents from '@/components/BannerComponents.vue'
import footerComponents from '@/components/footerComponents.vue'

export default {
  name: 'LoginView',
  components: {
    BannerComponents,
    footerComponents
  },
  data() {
    return {
      isRegister: false,
      isLoggedIn: localStorage.getItem('isLoggedIn') === 'true',
      form: {
        name: '',
        email: '',
        password: ''
      },
      loading: false,
      message: null
    };
  },
  methods: {
    toggleMode() {
      this.isRegister = !this.isRegister;
      this.message = null;
      this.form = { name: '', email: '', password: '' };
    },

    async handleLogin() {
      this.loading = true;
      this.message = null;

      try {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(
          (u) => u.email === this.form.email && u.password === this.form.password
        );

        await new Promise((resolve) => setTimeout(resolve, 1000));

        if (user) {
          this.message = { type: 'success', text: `¡Bienvenido ${user.name}!` };
          localStorage.setItem('loggedUser', JSON.stringify(user));
          localStorage.setItem('isLoggedIn', 'true'); //  marca sesión activa

          setTimeout(() => this.$router.push('/'), 1500);
        } else {
          this.message = { type: 'error', text: 'Credenciales incorrectas.' };
        }
      } finally {
        this.loading = false;
      }
    },

    async handleRegister() {
      this.loading = true;
      this.message = null;

      try {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const exists = users.some((u) => u.email === this.form.email);

        if (exists) {
          this.message = { type: 'error', text: 'Este correo ya está registrado.' };
        } else {
          const newUser = { ...this.form };
          users.push(newUser);
          localStorage.setItem('users', JSON.stringify(users));
          this.message = { type: 'success', text: '¡Usuario registrado con éxito!' };

          setTimeout(() => {
            this.isRegister = false;
            this.form = { name: '', email: '', password: '' };
          }, 1500);
        }
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}


.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 200px);
  padding: 20px;
}

.login-form {
  background: white;
  border-radius: 15px;
  padding: 40px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
}
.already-logged {
  text-align: center;
  padding: 20px;
  background: #eef;
  border-radius: 8px;
}
.btn-home {
  display: inline-block;
  margin-top: 10px;
  background: #007bff;
  color: white;
  padding: 8px 15px;
  border-radius: 6px;
  text-decoration: none;
}
.login-title {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
  font-size: 2rem;
  font-weight: bold;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: #555;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 12px 15px;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s;
  box-sizing: border-box;
}

.form-group input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.btn-login {
  width: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 15px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  margin-top: 10px;
}

.btn-login:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.btn-login:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.login-footer {
  text-align: center;
  margin-top: 20px;
  color: #666;
}

.login-footer a {
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
}

.login-footer a:hover {
  text-decoration: underline;
}

.message {
  margin-top: 20px;
  padding: 12px;
  border-radius: 6px;
  text-align: center;
  font-weight: 500;
}

.message.error {
  background: #fee;
  color: #c33;
  border: 1px solid #fcc;
}

.message.success {
  background: #efe;
  color: #363;
  border: 1px solid #cfc;
}
</style>
