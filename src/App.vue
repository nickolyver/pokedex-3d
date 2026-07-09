<template>
  <div id="app">
    <header class="app-header">
      <router-link to="/" class="logo">
        <h1>Pokédex 3D</h1>
      </router-link>
      <button class="theme-toggle" @click="toggleTheme" :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'">
        <span v-if="isDark">☀️</span>
        <span v-else>🌙</span>
      </button>
    </header>
    <main>
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useTheme } from './composables/useTheme'

const { isDark, toggleTheme } = useTheme()
</script>

<style lang="scss">
.app-header {
  background: var(--header-bg);
  padding: 1rem 2rem;
  border-bottom: 2px solid var(--accent);
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: background 0.3s;

  .logo {
    text-decoration: none;

    h1 {
      color: var(--text-primary);
      font-size: 1.8rem;
      margin: 0;
      font-weight: 700;
      letter-spacing: -0.5px;

      &:hover {
        color: var(--accent);
        transition: color 0.2s;
      }
    }
  }
}

.theme-toggle {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 1.2rem;
  transition: transform 0.2s, background 0.3s;

  &:hover {
    transform: scale(1.1);
  }
}

main {
  min-height: calc(100vh - 70px);
}
</style>
