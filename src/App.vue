<template>
  <div id="app">
    <header class="app-header">
      <router-link to="/" class="logo">
        <h1>Pokédex 3D</h1>
      </router-link>
    </header>
    <main>
      <router-view />
    </main>
  </div>
</template>

<script setup>
</script>

<style lang="scss">
.app-header {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  padding: 1rem 2rem;
  border-bottom: 2px solid #e63946;
  position: sticky;
  top: 0;
  z-index: 100;

  .logo {
    text-decoration: none;
    
    h1 {
      color: #fff;
      font-size: 1.8rem;
      margin: 0;
      font-weight: 700;
      letter-spacing: -0.5px;
      
      &:hover {
        color: #e63946;
        transition: color 0.2s;
      }
    }
  }
}

main {
  min-height: calc(100vh - 70px);
}
</style>
