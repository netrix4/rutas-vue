<script setup>
import { RouterLink, RouterView } from "vue-router";
</script>

<template>
  <header>
    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/tienda">Tienda</RouterLink>
    </nav>
  </header>

  <RouterView />
  <footer><h2>&copy 2025</h2></footer>
</template>

<style scoped></style>
