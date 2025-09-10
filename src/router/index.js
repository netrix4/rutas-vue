import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/Home.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: Home,
    },
    {
      path: "/tienda",
      name: "tienda",
      component: () => import("../views/Tienda.vue"),
    },
    {
      path: "/:pathMatch(.*)*",
      redirect: "/", // Redirects any unknown path to the home page
    },
  ],
});

export default router;
