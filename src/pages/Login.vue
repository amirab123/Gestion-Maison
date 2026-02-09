<template>
  <div class="login-page">
    <div class="login-card">
      <h1>Connexion</h1>
      <p class="subtitle">Accédez à votre espace personnel</p>

      <form @submit.prevent="loginUser">
        <div class="field">
          <input
            v-model="email"
            type="email"
            placeholder=" "
            required
          />
          <label>Email</label>
        </div>

        <div class="field">
          <input
            v-model="password"
            type="password"
            placeholder=" "
            required
          />
          <label>Mot de passe</label>
        </div>

        <p v-if="error" class="error">{{ error }}</p>

        <button :disabled="loading">
          {{ loading ? 'Connexion...' : 'Se connecter' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { useUserStore } from '../stores/userStore'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

const router = useRouter()
const userStore = useUserStore()

const loginUser = async () => {
  error.value = ''
  loading.value = true

  try {
    const res = await axios.post(
      'http://localhost/maison/api/login.php',
      { email: email.value, password: password.value }
    )

    if (res.data.success) {
      userStore.login(res.data.user)
      router.push('/')
    } else {
      error.value = res.data.message || 'Erreur de connexion'
    }
  } catch (e) {
    error.value = 'Impossible de se connecter au serveur'
    console.error(e)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* Page */
.login-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea, #764ba2);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* Carte */
.login-card {
  background: white;
  padding: 2.5rem;
  width: 100%;
  max-width: 380px;
  border-radius: 18px;
  box-shadow: 0 25px 45px rgba(0, 0, 0, 0.2);
}

/* Titre */
h1 {
  text-align: center;
  margin-bottom: 0.3rem;
  color: #333;
}

.subtitle {
  text-align: center;
  margin-bottom: 2rem;
  color: #777;
  font-size: 0.9rem;
}

/* Champs */
.field {
  position: relative;
  margin-bottom: 1.4rem;
}

.field input {
  width: 100%;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid #ddd;
  outline: none;
  font-size: 0.95rem;
  transition: border 0.3s, box-shadow 0.3s;
}

.field input:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15);
}

/* Label flottant */
.field label {
  position: absolute;
  top: 50%;
  left: 1rem;
  color: #999;
  font-size: 0.85rem;
  pointer-events: none;
  transform: translateY(-50%);
  transition: 0.3s;
  background: white;
  padding: 0 0.3rem;
}

.field input:focus + label,
.field input:not(:placeholder-shown) + label {
  top: -8px;
  font-size: 0.75rem;
  color: #667eea;
}

/* Erreur */
.error {
  color: #e63946;
  font-size: 0.85rem;
  margin-bottom: 1rem;
  text-align: center;
}

/* Bouton */
button {
  width: 100%;
  padding: 0.9rem;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
}

button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>
