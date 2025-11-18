<template>
  <div>
    <h2>Tasks</h2>

    <!-- ✔ REQUIREMENT: Form Handling -->
    <form @submit.prevent="addTask" class="d-flex gap-2 my-3">
      <!-- ✔ REQUIREMENT: v-model -->
      <input v-model="newTask" class="form-control" placeholder="New task..." />
      <button class="btn btn-success">Add</button>
    </form>

    <p class="text-muted">
      Completed: {{ completedCount }} / {{ tasks.length }}
    </p>

    <ul class="list-group">
      <!-- ✔ REQUIREMENT: Loops -->
      <TaskItem
        v-for="t in tasks"
        :key="t.id"
        :task="t"
        @deleteTask="deleteTask"
        @updateTask="updateTask"
      />
    </ul>
  </div>
</template>

<script setup>
import TaskItem from "../components/TaskItem.vue";

/* ✔ REQUIREMENT: Reactive objects */
import { ref, computed, watch } from "vue";

const newTask = ref("");
const tasks = ref(JSON.parse(localStorage.getItem("tasks")) || []);

/* ✔ REQUIREMENT: CRUD (Create) */
function addTask() {
  if (!newTask.value.trim()) return;

  tasks.value.push({
    id: Date.now(),
    title: newTask.value,
    completed: false
  });

  newTask.value = "";
}

/* ✔ REQUIREMENT: CRUD (Delete) */
function deleteTask(id) {
  tasks.value = tasks.value.filter(t => t.id !== id);
}

/* ✔ REQUIREMENT: CRUD (Update) */
function updateTask(updated) {
  const task = tasks.value.find(t => t.id === updated.id);
  if (task) task.title = updated.title;
}

/* ✔ REQUIREMENT: LocalStorage */
watch(tasks, () => {
  localStorage.setItem("tasks", JSON.stringify(tasks.value));
}, { deep: true });

/* ✔ REQUIREMENT: Computed properties */
const completedCount = computed(() =>
  tasks.value.filter(t => t.completed).length
);
</script>
