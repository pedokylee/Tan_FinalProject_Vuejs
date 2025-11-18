<template>
  <li class="list-group-item d-flex justify-content-between">
    <span>{{ habit.name }} — {{ habit.streak }} days</span>

    <!-- ✔ REQUIREMENT: defineEmits -->
    <button class="btn btn-primary btn-sm" @click="$emit('increment', habit.id)">+1</button>
  </li>
</template>

<script setup>
/* ✔ REQUIREMENT: defineProps */
defineProps(["habit"]);
/* ✔ REQUIREMENT: defineEmits */
defineEmits(["increment"]);
</script>
