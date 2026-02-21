<template>
  <h1>Parent Component</h1>

  <p>Welcome User: {{ userId }}</p>

  <p>This is a simple parent component that receives 1 route parameter</p>

  <!-- Pass route param to child -->
  <ChildC :msg="userId" />

  <div class="card"></div>
</template>

<script setup>
import { useRoute } from 'vue-router';
import ChildC from './ChildComp.vue';

// Access current route
const route = useRoute();

// Make a reactive variable for userId
const userId = route.params.name || 'Guest';

// Optional: Log for debugging
if (userId) {
  console.log('Fetching data for user:', userId);
  // Fetch user data based on ID
} else {
  console.log('No user ID provided. Displaying a list of users or a generic page.');
}
</script>
