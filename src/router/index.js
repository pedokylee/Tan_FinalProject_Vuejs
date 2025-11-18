// ✔ REQUIREMENT: Routing
import { createRouter, createWebHistory } from "vue-router";

import Home from "../pages/HomePage.vue";
import Tasks from "../pages/TasksPage.vue";

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: Home },   // ✔ Landing page
    { path: "/tasks", component: Tasks }
  ]
});
