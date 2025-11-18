import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

/* ✔ REQUIREMENT: Routing registration */
createApp(App).use(router).mount("#app");
