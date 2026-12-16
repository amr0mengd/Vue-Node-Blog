import { createRouter, createWebHistory } from "vue-router";
import About from "./components/routes/About.vue";
import Home from "./components/routes/Home.vue";
import NotFound from "./components/routes/NotFound.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { name: "home", path: "/", component: Home },
    { name: "about", path: "/about", component: About },
    { name: "notFound", path: "/:pathMatch(.*)*", component: NotFound },
  ],
});

export default router;
