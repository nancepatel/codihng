<template>
  <header class="main-header bg-info text-white p-3 rounded-header" :class="navClass">
    <div class="d-flex justify-content-between align-items-center">

      <!-- Left Menu -->
      <ul class="navbar-nav d-flex flex-row">
        <li class="nav-item me-3">
          <router-link class="nav-link" to="/">Home</router-link>
        </li>

        <li class="nav-item me-3">
          <router-link class="nav-link" to="/user-state">User</router-link>
        </li>

        <li class="nav-item me-3">
          <router-link class="nav-link" to="/product">Product</router-link>
        </li>

        <!-- Dropdown -->
        <li class="nav-item dropdown me-3">
          <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            User
          </a>
          <ul class="dropdown-menu">
            <li>
              <router-link class="dropdown-item" to="/user">Users</router-link>
            </li>
            <li>
              <router-link class="dropdown-item" to="/add-user">Add New</router-link>
            </li>
            <li>
              <hr class="dropdown-divider" />
            </li>
            <li>
              <router-link class="dropdown-item" to="/one">Something else</router-link>
            </li>
          </ul>
        </li>
      </ul>

      <!-- Right Menu -->
      <ul class="navbar-nav d-flex flex-row align-items-center">
        <!-- Profile -->
        <li class="nav-item me-2">
          <router-link class="nav-link" to="/profile">
            <i class="bi bi-person-fill"></i>
          </router-link>
        </li>

        <!-- Logout -->
        <li class="nav-item me-2">
          <router-link class="nav-link text-danger" to="/logout">
            Logout <i class="bi bi-box-arrow-right"></i>
          </router-link>
        </li>

        <!-- Dark/Light Toggle -->
        <li class="nav-item">
          <button class="btn btn-sm border" :class="{ 'text-dark': !darkNav, 'text-light': darkNav }"
            @click="darkNav = !darkNav">
            <i :class="darkNav ? 'bi bi-moon' : 'bi bi-sun'"></i>
          </button>
        </li>
      </ul>
    </div>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue';

const darkNav = ref(false);

const navClass = computed(() => ({
  'navbar-light bg-light': !darkNav.value,
  'navbar-dark bg-dark': darkNav.value
}));
</script>

<style>
.main-header {
  position: sticky;
  top: 0;
  margin-top: 1.5rem;
  z-index: 1000;
  /* width: calc(100% - 220px); */
  width: 100% !important;
  transition: 0.3s;
}

.rounded-header {
  border-radius: 12px;
}

.navbar-nav .nav-link {
  cursor: pointer;
}

/* Active link style */
.nav-link.active {
  text-decoration-line: underline;
  text-decoration-style: wavy;
  text-decoration-color: black;
  transition: margin-left 0.5s;
}

.nav-link:hover {
  color: rgb(2, 252, 210);;
  text-decoration-line: underline;
  text-decoration-style: wavy;
  text-decoration-color: rgb(2, 252, 210);
  font-weight: 500;
  transition: margin-left 0.1s;
}

@media (max-width: 768px) {
  .main-header {
    width: 100%;
    margin-left: 0;
    margin-top: 1.5rem;
    border-radius: 0;
  }
}
</style>
