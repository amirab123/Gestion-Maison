<template>
  <div id="app">
    <!-- Header -->
    <header class="header">
      <h1 @click="$router.push('/')">Maison à vendre</h1>
      <nav>
        <router-link to="/">Accueil</router-link>
        <router-link v-if="!user" to="/signup">Inscription</router-link>
        <router-link v-if="!user" to="/login">Connexion</router-link>
        <router-link v-if="user" to="/add-house">Ajouter maison</router-link>
        <button v-if="user" @click="logoutUser">Déconnexion</button>
      </nav>
    </header>


    <main>
      <router-view/>
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useUserStore } from './stores/userStore'

const userStore = useUserStore()

const user = computed(() => userStore.user)

const logoutUser = () => {
  userStore.logout()
}
</script>

<style>

body, html {
  margin: 0;
  font-family: Arial, sans-serif;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color:  #667eea;
  padding: 10px 20px;
  color: #fff;
}

.header h1 {
  cursor: pointer;
  margin: 0;
}

.header nav {
  display: flex;
  align-items: center;
  gap: 15px;
}

.header nav a {
  color: #fff;
  text-decoration: none;
  font-weight: bold;
}

.header nav a.router-link-active {
  text-decoration: underline;
}

.header nav button {
  background: #e76f51;
  border: none;
  padding: 5px 10px;
  color: #fff;
  font-weight: bold;
  cursor: pointer;
}

.header nav button:hover {
  opacity: 0.9;
}

main {
  padding: 20px;
}

/* Responsive */
@media (max-width: 600px) {
  .header {
    flex-direction: column;
    align-items: flex-start;
  }

  .header nav {
    flex-direction: column;
    gap: 10px;
  }
}
</style>
