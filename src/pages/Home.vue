<template>
  <div class="maisons-page">
    <h1>Maisons en vente</h1>

    <div class="controls">
      <select v-model="filterType">
        <option value="">Tous</option>
        <option value="unifamiliale">Unifamiliale</option>
        <option value="condo">Condo</option>
        <option value="duplex">Duplex</option>
      </select>

      <select v-model="sortOrder">
        <option value="asc">Prix croissant</option>
        <option value="desc">Prix décroissant</option>
      </select>
    </div>

    <div class="grid">
      <MaisonCard v-for="m in maisons" :key="m.id" :maison="m"/>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import axios from 'axios'
import MaisonCard from '../components/MaisonCard.vue'

const maisons = ref([])
const filterType = ref('')
const sortOrder = ref('asc')

const fetchMaisons = async () => {
  try {
    const res = await axios.get('http://localhost/maison/api/houses.php', {
      params: { type: filterType.value, sort: sortOrder.value }
    })
    maisons.value = res.data
  } catch(e) {
    console.error(e)
  }
}

watch([filterType, sortOrder], fetchMaisons)
onMounted(fetchMaisons)
</script>

<style scoped>
.maisons-page {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

h1 {
  text-align: center;
  margin-bottom: 2rem;
  color: #333;
}

/* Filtres */
.controls {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
}

.controls select {
  padding: 0.6rem 1rem;
  border-radius: 8px;
  border: 1px solid #ddd;
  font-size: 0.95rem;
  outline: none;
  transition: border 0.3s, box-shadow 0.3s;
}

.controls select:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15);
}

/* Grid maisons */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.8rem;
}

/* Exemple style pour MaisonCard (si besoin) */
.maison-card {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.12);
  transition: transform 0.2s, box-shadow 0.2s;
}

.maison-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.18);
}

.maison-card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}

.maison-card .content {
  padding: 1rem;
}

.maison-card .title {
  font-weight: 600;
  font-size: 1.1rem;
  margin-bottom: 0.3rem;
}

.maison-card .price {
  color: #667eea;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.maison-card .type {
  font-size: 0.85rem;
  color: #555;
}
</style>
