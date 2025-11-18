<template>
  <footer class="text-center text-muted py-3">
    {{ text }}
  </footer>
</template>

<script setup>
/* ✔ REQUIREMENT: defineProps */
defineProps({ text: String });
</script>
