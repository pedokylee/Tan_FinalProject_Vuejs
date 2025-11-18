<template>
  <div>
    <h2>Welcome!</h2>
    <p>This is your Task Manager App.</p>

    <h4 class="mt-4">Random Motivation</h4>

    <!-- ✔ REQUIREMENT: Conditionals -->
    <p v-if="loading">Loading...</p>
    <p v-else>{{ quote }}</p>

    <button class="btn btn-secondary" @click="fetchQuote">Refresh</button>
  </div>
</template>

<script setup>
/* ✔ REQUIREMENT: Reactive objects (ref) */
import { ref, onMounted } from "vue";

const quote = ref("");
const loading = ref(false);

/* ✔ REQUIREMENT: Fetching data from API */
async function fetchQuote() {
  loading.value = true;
  const res = await fetch("https://api.adviceslip.com/advice");
  const data = await res.json();
  quote.value = data.slip.advice;
  loading.value = false;
}

/* ✔ REQUIREMENT: onMounted */
onMounted(fetchQuote);
</script>
