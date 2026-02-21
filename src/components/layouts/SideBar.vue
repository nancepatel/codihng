<template>
  <div>
    <!-- Primary Sidebar -->
    <nav id="sidebar-primary" class="sidebar bg-dark text-white">
      <h4 class="p-3">Main Sidebar</h4>
      <b-nav vertical class="flex-column p-2">
        <b-nav-item v-for="link in links" :key="link.name" :to="link.path" :active="isActive(link.path)"
          class="text-white mb-1">
          {{ link.name }}
        </b-nav-item>
      </b-nav>
    </nav>

    <!-- Main Content Placeholder -->
    <div class="main-content" :style="{ marginLeft: sidebarWidth + 'px' }">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import { BNav, BNavItem } from 'bootstrap-vue-next';

// const router = useRouter();
const route = useRoute();

const links = computed(() => [
  { name: route.name, path: route.path },
]);

const sidebarWidth = ref(250);
function isActive(path) {
  return route.path === path;
}
</script>

<style scoped>
/* Sidebar */
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  width: 220px;
  /* matches sidebarWidth */
  height: 100vh;
  overflow-y: auto;
  z-index: 1000;
  transition: 0.3s;
}

/* Sidebar links hover */
.sidebar .nav-link:hover {
  background-color: #495057;
  border-radius: 5px;
}

/* Responsive */
@media (max-width: 768px) {
  .sidebar {
    position: relative;
    width: 100%;
    height: auto;
  }

}
</style>
