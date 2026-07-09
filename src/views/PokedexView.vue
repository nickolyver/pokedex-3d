<template>
  <div class="pokedex">
    <div class="search-bar">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search Pokémon..."
        class="search-input"
      />
    </div>

    <div v-if="loading" class="loading">
      <div class="pokeball-spinner"></div>
      <p>Loading Pokémon...</p>
    </div>

    <div v-else class="pokemon-grid">
      <router-link
        v-for="poke in filteredPokemon"
        :key="poke.id"
        :to="`/pokemon/${poke.id}`"
        class="pokemon-card"
        :class="poke.types[0]"
      >
        <span class="pokemon-id">#{{ String(poke.id).padStart(3, '0') }}</span>
        <span v-if="poke.has3dModel" class="badge-3d">3D</span>
        <img :src="poke.sprite" :alt="poke.name" class="pokemon-img" loading="lazy" />
        <h3 class="pokemon-name">{{ poke.name }}</h3>
        <div class="pokemon-types">
          <span v-for="type in poke.types" :key="type" class="type-badge" :class="type">
            {{ type }}
          </span>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { usePokemon } from '../composables/usePokemon'

const { pokemonList, loading, fetchPokemonList } = usePokemon()
const searchQuery = ref('')

const filteredPokemon = computed(() => {
  if (!searchQuery.value) return pokemonList.value
  const q = searchQuery.value.toLowerCase()
  return pokemonList.value.filter(
    p => p.name.includes(q) || String(p.id).includes(q)
  )
})

onMounted(() => {
  fetchPokemonList(151)
})
</script>

<style lang="scss" scoped>
.pokedex {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.search-bar {
  margin-bottom: 2rem;
  display: flex;
  justify-content: center;

  .search-input {
    width: 100%;
    max-width: 500px;
    padding: 0.8rem 1.5rem;
    border-radius: 50px;
    border: 2px solid var(--border);
    background: var(--search-bg);
    color: var(--text-primary);
    font-size: 1rem;
    outline: none;
    transition: border-color 0.2s, background 0.3s;

    &:focus {
      border-color: var(--accent);
    }

    &::placeholder {
      color: var(--text-muted);
    }
  }
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 4rem;

  .pokeball-spinner {
    width: 50px;
    height: 50px;
    border: 4px solid var(--accent);
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.pokemon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.5rem;
}

.pokemon-card {
  background: var(--bg-card);
  border-radius: 16px;
  padding: 1.5rem;
  text-align: center;
  text-decoration: none;
  transition: transform 0.2s, box-shadow 0.2s, background 0.3s;
  border: 1px solid var(--border);
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  }

  .pokemon-id {
    position: absolute;
    top: 0.5rem;
    right: 0.8rem;
    font-size: 0.8rem;
    color: var(--text-muted);
    font-weight: 700;
  }

  .badge-3d {
    position: absolute;
    top: 0.5rem;
    left: 0.8rem;
    background: linear-gradient(135deg, var(--accent), var(--accent-light));
    color: #fff;
    font-size: 0.65rem;
    font-weight: 700;
    padding: 0.15rem 0.5rem;
    border-radius: 10px;
    letter-spacing: 0.5px;
  }

  .pokemon-img {
    width: 120px;
    height: 120px;
    object-fit: contain;
    filter: drop-shadow(0 5px 10px rgba(0,0,0,0.3));
    transition: transform 0.2s;
  }

  &:hover .pokemon-img {
    transform: scale(1.1);
  }

  .pokemon-name {
    text-transform: capitalize;
    margin: 0.5rem 0;
    font-size: 1.1rem;
    color: var(--text-primary);
  }

  .pokemon-types {
    display: flex;
    gap: 0.4rem;
    justify-content: center;
  }
}

.type-badge {
  padding: 0.2rem 0.6rem;
  border-radius: 20px;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: capitalize;

  &.fire { background: #f08030; }
  &.water { background: #6890f0; }
  &.grass { background: #78c850; }
  &.electric { background: #f8d030; color: #333; }
  &.psychic { background: #f85888; }
  &.ice { background: #98d8d8; color: #333; }
  &.dragon { background: #7038f8; }
  &.dark { background: #705848; }
  &.fairy { background: #ee99ac; color: #333; }
  &.normal { background: #a8a878; }
  &.fighting { background: #c03028; }
  &.flying { background: #a890f0; }
  &.poison { background: #a040a0; }
  &.ground { background: #e0c068; color: #333; }
  &.rock { background: #b8a038; }
  &.bug { background: #a8b820; }
  &.ghost { background: #705898; }
  &.steel { background: #b8b8d0; color: #333; }
}
</style>
