<script setup>
import { computed, ref } from 'vue'
import { usePokemonStore } from '@/stores/PokemonPinia.js'

const store = usePokemonStore()
const equipoSeleccionado = computed(() => store.seleccionados)

// nombre del equipo
const nombreEquipo = ref('Mi equipo Pokémon')
const nuevoNombre = ref(nombreEquipo.value)

const guardarNombre = () => {
  if (nuevoNombre.value.trim()) {
    nombreEquipo.value = nuevoNombre.value.trim()
  }
}
</script>

<template>
  <div class="equipo-container">
    <h1 class="nombre-titulo">{{ nombreEquipo }}</h1>

    <div class="nombre-section">
      <form @submit.prevent="guardarNombre">
        <input
          v-model="nuevoNombre"
          type="text"
          placeholder="Nombre del equipo"
          class="nombre-input"
        />
        <button type="submit" class="btn-guardar">Guardar</button>
      </form>
    </div>

    <div v-if="equipoSeleccionado.length === 0" class="vacio">
      <p>No hay Pokémon en tu equipo 😢</p>
      <router-link to="/listado" class="btn-link">Ir al listado</router-link>
    </div>

    <div v-else class="equipo-content">
      <p class="contador">{{ equipoSeleccionado.length }} / 5 Pokémon</p>
      <div class="pokemon-grid">
        <div
          v-for="pokemon in equipoSeleccionado"
          :key="pokemon.id"
          class="pokemon-item"
        >
          <img :src="pokemon.image" :alt="pokemon.name" />
          <p>{{ pokemon.name }}</p>
          <button @click="store.removerPokemon(pokemon)">
            Remover
          </button>
        </div>
      </div>
      <router-link to="/listado" class="btn-link">Agregar más</router-link>
    </div>
  </div>
</template>

<style scoped>
.equipo-container {
  text-align: center;
  padding: 2rem;
  color: white;
}

.nombre-input {
  padding: 0.5rem;
  margin-right: 0.5rem;
}

.btn-guardar,
.btn-remover,
.btn-link {
  background: #ff3d3d;
  color: white;
  border: none;
  padding: 0.4rem 0.8rem;
  border-radius: 4px;
  cursor: pointer;
}

.btn-link {
  display: inline-block;
  margin-top: 1rem;
  text-decoration: none;
}

.pokemon-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  margin-top: 1rem;
}

.pokemon-item {
  background: #fff;
  color: #000;
  border-radius: 8px;
  padding: 1rem;
  width: 120px;
}

.pokemon-item img {
  width: 100%;
}
</style>
