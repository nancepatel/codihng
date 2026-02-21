<template>
  <div class="dashboard-layout">
    <div class="d-flex justify-content-center align-items-center min-vh-100">
      <div>
        <!-- Your content to be centered goes here -->
        <h1> Hello, {{ $store.state.login.user.name }}</h1>
        <p>This content is Dynamic.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>