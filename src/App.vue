
<template>
  <component :is="currentLayout">
  </component>
</template>

<script setup>
import LoginLayout from './components/layouts/LoginLayout.vue';
import MainLayout from './components/layouts/MainLayout.vue';
import { useStore } from 'vuex'; // Use useStore for Vuex with Composition API
import { computed } from 'vue';
import { useRoute } from 'vue-router'; // Import useRoute to get the current route

const store = useStore();
const route = useRoute();

const currentLayout = computed(() => {

  if (route.meta.requiresAuth && store.getters['login/isAuthenticated']) {

    return MainLayout; // Return the component itself, not its name as a string

  } else if (!route.meta.requiresAuth) {
    return LoginLayout; // Return the component itself
  }

  return LoginLayout; // Default to LoginLayout
});
</script>
<style>
body {
  margin: 0;
}
</style>
