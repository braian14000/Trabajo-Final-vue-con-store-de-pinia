<script setup>
import { RouterView, RouterLink } from 'vue-router'
</script>

<template>
  <header>
    <nav>
      <RouterLink to="/listado">ELEGIR TUS POKEMONES</RouterLink>
      <RouterLink to="/pokemon">TU EQUIPO</RouterLink>
    </nav>
  </header>

  <!-- 👇 Aquí se muestran las vistas -->
  <RouterView />
</template>

<style scoped>
header {
  text-align: center;
  padding: 1rem;
  background: #1a2a4e;
}

nav a {
  color: white;
  text-decoration: none;
  margin: 0 1rem;
  font-weight: bold;
}

nav a:hover {
  text-decoration: underline;
}
</style>
