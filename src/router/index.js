import { createRouter, createWebHistory } from 'vue-router'

import Home from "../views/Home.vue";
import Interest from "../views/Interest.vue";
import Thoughts from "../views/Thoughts.vue";

const routes = [
  {path: "/", name: "Home", component: Home},
  {path: "/interest", name: "Intresse", component: Interest},
  {path:"/thoughts", name: "Tankar", component: Thoughts}
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
