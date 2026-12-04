import { createRouter, createWebHistory } from 'vue-router'

import Home from "../views/Home.vue";
import Interest from "../views/Interest.vue";

const routes = [
  {path: "/", name: "Home", component: Home},
  {path: "/interest", name: "Intresse", component: Interest}
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
