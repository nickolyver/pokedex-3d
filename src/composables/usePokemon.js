import { ref } from 'vue'
import axios from 'axios'

const POKEAPI_BASE = 'https://pokeapi.co/api/v2'

export function usePokemon() {
  const pokemonList = ref([])
  const pokemon = ref(null)
  const loading = ref(false)
  const error = ref(null)

  async function fetchPokemonList(limit = 151, offset = 0) {
    loading.value = true
    error.value = null
    try {
      const { data } = await axios.get(`${POKEAPI_BASE}/pokemon`, {
        params: { limit, offset }
      })

      const details = await Promise.all(
        data.results.map(p =>
          axios.get(p.url).then(res => res.data)
        )
      )

      const list = details.map(p => ({
        id: p.id,
        name: p.name,
        sprite: p.sprites.other['official-artwork'].front_default,
        types: p.types.map(t => t.type.name),
        has3dModel: false,
        model3dUrl: `https://raw.githubusercontent.com/Pokemon-3D-api/assets/main/models/opt/regular/${p.id}.glb`
      }))

      pokemonList.value = list

      // Check which ones have 3D models available (in background, non-blocking)
      check3dAvailability(list)
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function fetchPokemon(id) {
    loading.value = true
    error.value = null
    try {
      const { data } = await axios.get(`${POKEAPI_BASE}/pokemon/${id}`)
      const { data: species } = await axios.get(`${POKEAPI_BASE}/pokemon-species/${id}`)

      const description = species.flavor_text_entries
        .find(e => e.language.name === 'en')
        ?.flavor_text.replace(/\f|\n/g, ' ') || 'No description available.'

      pokemon.value = {
        id: data.id,
        name: data.name,
        sprite: data.sprites.other['official-artwork'].front_default,
        types: data.types.map(t => t.type.name),
        stats: data.stats.map(s => ({
          name: s.stat.name,
          value: s.base_stat
        })),
        height: data.height / 10,
        weight: data.weight / 10,
        abilities: data.abilities.map(a => a.ability.name),
        description,
        model3dUrl: `https://raw.githubusercontent.com/Pokemon-3D-api/assets/main/models/opt/regular/${data.id}.glb`
      }
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function check3dAvailability(list) {
    // Check in batches to avoid overwhelming the browser
    const batchSize = 20
    for (let i = 0; i < list.length; i += batchSize) {
      const batch = list.slice(i, i + batchSize)
      const results = await Promise.allSettled(
        batch.map(p =>
          fetch(p.model3dUrl, { method: 'HEAD' })
            .then(res => ({ id: p.id, available: res.ok }))
        )
      )
      results.forEach(r => {
        if (r.status === 'fulfilled' && r.value.available) {
          const poke = pokemonList.value.find(p => p.id === r.value.id)
          if (poke) poke.has3dModel = true
        }
      })
    }
  }

  return {
    pokemonList,
    pokemon,
    loading,
    error,
    fetchPokemonList,
    fetchPokemon
  }
}
