<template>

  <li class="list-group-item d-flex justify-content-between align-items-center">

    <!-- LEFT SIDE (Checkbox + Title or Edit Input) -->
    <div class="d-flex align-items-center gap-2">

      <!-- ✔ REQUIREMENT: v-model binding -->
      <input type="checkbox" v-model="task.completed" />

      <!-- ✔ REQUIREMENT: Conditionals -->
      <template v-if="editing">
        <input v-model="editTitle" class="form-control form-control-sm" />
      </template>

      <template v-else>
        <span :class="{ 'text-decoration-line-through': task.completed }">
          {{ task.title }}
        </span>
      </template>
    </div>

    <!-- RIGHT SIDE BUTTONS -->
    <div class="d-flex gap-1">
      <button class="btn btn-warning btn-sm" @click="toggleEdit">
        {{ editing ? "Save" : "Edit" }}
      </button>

      <button class="btn btn-danger btn-sm" @click="$emit('deleteTask', task.id)">
        X
      </button>
    </div>

  </li>

</template>

<script setup>
/* ✔ REQUIREMENT: defineProps */
const props = defineProps(["task"]);

/* ✔ REQUIREMENT: defineEmits */
const emit = defineEmits(["deleteTask", "updateTask"]);

/* ✔ REQUIREMENT: Reactive objects */
import { ref } from "vue";

const editing = ref(false);
const editTitle = ref(props.task.title);

function toggleEdit() {
  if (editing.value) {
    // ✔ REQUIREMENT: CRUD (Update)
    emit("updateTask", { id: props.task.id, title: editTitle.value });
  }
  editing.value = !editing.value;
}
</script>
