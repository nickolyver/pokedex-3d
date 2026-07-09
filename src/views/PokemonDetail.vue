<template>
  <div class="pokemon-detail">
    <router-link to="/" class="back-btn">← Back to Pokédex</router-link>

    <div v-if="loading" class="loading">
      <div class="pokeball-spinner"></div>
      <p>Loading...</p>
    </div>

    <div v-else-if="pokemon" class="detail-content">
      <div class="info-panel">
        <div class="info-header">
          <span class="pokemon-id">#{{ String(pokemon.id).padStart(3, '0') }}</span>
          <h2 class="pokemon-name">{{ pokemon.name }}</h2>
          <div class="pokemon-types">
            <span v-for="type in pokemon.types" :key="type" class="type-badge" :class="type">
              {{ type }}
            </span>
          </div>
        </div>

        <p class="description">{{ pokemon.description }}</p>

        <div class="meta">
          <div class="meta-item">
            <span class="label">Height</span>
            <span class="value">{{ pokemon.height }}m</span>
          </div>
          <div class="meta-item">
            <span class="label">Weight</span>
            <span class="value">{{ pokemon.weight }}kg</span>
          </div>
        </div>

        <div class="abilities">
          <h4>Abilities</h4>
          <div class="ability-list">
            <span v-for="ability in pokemon.abilities" :key="ability" class="ability">
              {{ ability }}
            </span>
          </div>
        </div>

        <div class="stats">
          <h4>Base Stats</h4>
          <div v-for="stat in pokemon.stats" :key="stat.name" class="stat-row">
            <span class="stat-name">{{ formatStatName(stat.name) }}</span>
            <div class="stat-bar">
              <div class="stat-fill" :style="{ width: `${(stat.value / 255) * 100}%` }"></div>
            </div>
            <span class="stat-value">{{ stat.value }}</span>
          </div>
        </div>
      </div>

      <div class="model-panel">
        <div v-if="modelError" class="model-fallback">
          <img :src="pokemon.sprite" :alt="pokemon.name" class="fallback-img" />
          <p>3D model not available for this Pokémon</p>
        </div>
        <PokemonModel v-else :model-url="pokemon.model3dUrl" @error="modelError = true" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { usePokemon } from '../composables/usePokemon'
import PokemonModel from '../components/PokemonModel.vue'

const route = useRoute()
const { pokemon, loading, fetchPokemon } = usePokemon()
const modelError = ref(false)

function formatStatName(name) {
  const names = {
    'hp': 'HP',
    'attack': 'ATK',
    'defense': 'DEF',
    'special-attack': 'Sp.ATK',
    'special-defense': 'Sp.DEF',
    'speed': 'SPD'
  }
  return names[name] || name
}

onMounted(() => {
  fetchPokemon(route.params.id)
})

watch(() => route.params.id, (newId) => {
  if (newId) {
    modelError.value = false
    fetchPokemon(newId)
  }
})
</script>

<style lang="scss" scoped>
.pokemon-detail {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.back-btn {
  display: inline-block;
  color: #e63946;

  &:hover {
    color: #e63946;
  }
  font-size: 0.95rem;
  transition: color 0.2s;

  &:hover {
    color: #e63946;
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

.detail-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
}

.info-panel {
  background: var(--bg-card);
  border-radius: 16px;
  padding: 2rem;
  border: 1px solid var(--border);

  .info-header {
    margin-bottom: 1.5rem;

    .pokemon-id {
      color: var(--text-muted);
      font-weight: 700;
      font-size: 0.9rem;
    }

    .pokemon-name {
      text-transform: capitalize;
      font-size: 2rem;
      margin: 0.3rem 0;
    }

    .pokemon-types {
      display: flex;
      gap: 0.5rem;
    }
  }

  .description {
    color: var(--text-secondary);
    line-height: 1.6;
    margin-bottom: 1.5rem;
  }

  .meta {
    display: flex;
    gap: 2rem;
    margin-bottom: 1.5rem;

    .meta-item {
      .label {
        display: block;
        color: var(--text-muted);
        font-size: 0.8rem;
        text-transform: uppercase;
      }
      .value {
        font-size: 1.2rem;
        font-weight: 600;
      }
    }
  }

  .abilities {
    margin-bottom: 1.5rem;

    h4 {
      color: var(--text-muted);
      margin-bottom: 0.5rem;
      font-size: 0.85rem;
      text-transform: uppercase;
    }

    .ability-list {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .ability {
      background: var(--ability-bg);
      padding: 0.3rem 0.8rem;
      border-radius: 20px;
      font-size: 0.85rem;
      text-transform: capitalize;
    }
  }

  .stats {
    h4 {
      color: var(--text-muted);
      margin-bottom: 0.8rem;
      font-size: 0.85rem;
      text-transform: uppercase;
    }

    .stat-row {
      display: grid;
      grid-template-columns: 60px 1fr 40px;
      align-items: center;
      gap: 0.8rem;
      margin-bottom: 0.5rem;

      .stat-name {
        font-size: 0.8rem;
        color: var(--text-secondary);
        font-weight: 600;
      }

      .stat-bar {
        height: 6px;
        background: var(--stat-bar-bg);
        border-radius: 3px;
        overflow: hidden;

        .stat-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--accent), var(--accent-light));
          border-radius: 3px;
          transition: width 0.5s ease;
        }
      }

      .stat-value {
        font-size: 0.85rem;
        font-weight: 600;
        text-align: right;
      }
    }
  }
}

.model-panel {
  background: var(--bg-card);
  border-radius: 16px;
  border: 1px solid var(--border);
  min-height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  .model-fallback {
    text-align: center;
    padding: 2rem;

    .fallback-img {
      width: 250px;
      height: 250px;
      object-fit: contain;
      filter: drop-shadow(0 10px 20px rgba(0,0,0,0.4));
    }

    p {
      color: var(--text-muted);
      margin-top: 1rem;
    }
  }
}

.type-badge {
  padding: 0.25rem 0.7rem;
  border-radius: 20px;
  font-size: 0.75rem;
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
