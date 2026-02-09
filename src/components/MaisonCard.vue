<template>
  <div class="card">
    <img :src="maison.photo" alt="Maison"/>
    <h3>{{ maison.type }} - ${{ maison.prix }}</h3>
    <p>{{ maison.adresse }}</p>
    <p>{{ maison.chambres }} chambres, {{ maison.salles_bain }} salles de bain</p>
  </div>
</template>

<script setup>
const props = defineProps({ maison: Object })
</script>

<style>
.card { border: 1px solid #ccc; padding: 10px; margin: 10px; width: 200px; }
.card img { width: 100%; height: 150px; object-fit: cover; }
</style>
