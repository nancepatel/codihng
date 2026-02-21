<template>
  <div id="app">
    <!-- Sidebar -->
    <SideBar />

    <!-- Main content wrapper -->
    <div class="content-wrapper">
      <NavView class="mt-2" />
      <!-- Header -->

      <!-- Scrollable main content -->
      <main class="main-content p-3">
        <router-view />
      </main>

      <!-- Footer -->
      <FooterView />
    </div>
  </div>
</template>

<script setup>
import NavView from '../NavView.vue';
import FooterView from './FooterView.vue';
import SideBar from './SideBar.vue';
</script>

<style>
/* App wrapper */
#app {
  display: flex;
  font-family: 'Courier New', Courier, monospace, 'Helvetica Neue';
  min-height: 100vh;
  min-width: 100vh;
}

/* Sidebar width must match SideBar.vue */
.content-wrapper {
  margin-left: 220px;
  width: 100% !important;
}

/* Header sticky */
/* .content-wrapper>.navview, */
.main-content {
  width: 100%;
  padding: 20px;
  transition: margin-left 0.3s;
}

.main-content {
  overflow-y: auto;
  /* flex-grow: 1; */
  /* allows flex scroll */
  margin-left: 0 !important;
}

/* Footer */
/* .content-wrapper>footer {
  flex-shrink: 0;
} */


/* Responsive */
@media (max-width: 768px) {
  .content-wrapper {
    margin-left: 0;
    width: 100%;
  }
}
</style>
