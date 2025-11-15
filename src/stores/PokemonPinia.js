import { defineStore } from 'pinia'
import { ref } from 'vue'

export const usePokemonStore = defineStore('pokemonStore', () => {
  const seleccionados = ref([])

  function elegirPokemon(pokemon) {
    // Si el Pokémon ya está en el equipo
    if (seleccionados.value.some(p => p.id === pokemon.id)) {
      alert(`Ya elegiste a ${pokemon.name.toUpperCase()} 😅`)
      return
    }

    // Si hay espacio (máximo 5)
    if (seleccionados.value.length < 5) {
      seleccionados.value.push(pokemon)
      alert(`¡Elegiste a ${pokemon.name.toUpperCase()}! 🎉`)
    } else {
      alert('Ya tienes 5 Pokémon en tu equipo 💪')
    }
  }

 function removerPokemon(pokemon) {
    seleccionados.value = seleccionados.value.filter(p => p.id !== pokemon.id)
  }
  return { seleccionados, elegirPokemon, removerPokemon }
})

