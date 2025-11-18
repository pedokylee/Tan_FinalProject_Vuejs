<template>
  <nav class="navbar navbar-dark bg-dark navbar-expand-lg px-3">
    <a class="navbar-brand">{{ title }}</a>

    <ul class="navbar-nav ms-auto">
      <li class="nav-item"><router-link to="/" class="nav-link">Home</router-link></li>
      <li class="nav-item"><router-link to="/tasks" class="nav-link">Tasks</router-link></li>
    </ul>
  </nav>
</template>

<script setup>
/* ✔ REQUIREMENT: defineProps */
defineProps({ title: String });
</script>
