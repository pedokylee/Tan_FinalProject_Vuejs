<template>
  <!-- ✔ REQUIREMENT: Configurable Component -->
  <NavBar title="Task Manager App" />

  <div class="container py-4">
    <!-- ✔ REQUIREMENT: Routing -->
    <router-view />
  </div>

  <!-- ✔ REQUIREMENT: Configurable Component -->
  <FooterBar text="© 2025 Task App" />
</template>

<script setup>
import NavBar from "./components/NavBar.vue";
import FooterBar from "./components/FooterBar.vue";
</script>
