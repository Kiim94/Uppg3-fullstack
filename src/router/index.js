import { createRouter, createWebHistory } from 'vue-router'

//importera olika sidor som ska gå att navigera till
import Home from "../views/Home.vue";
import Interest from "../views/Interest.vue";
import Thoughts from "../views/Thoughts.vue";
import Practice from "../views/Practice.vue";

//skapa routes: bestäm path, namn på det, vilken komponent det handlar om
const routes = [
  {path: "/", name: "Home", component: Home},
  {path: "/interest", name: "Intresse", component: Interest},
  {path:"/thoughts", name: "Tankar", component: Thoughts},
  {path:"/practice", name: "Övning", component: Practice}
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
