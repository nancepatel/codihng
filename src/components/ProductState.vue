<template>
  <div class="container">
    products
    <p>this data you see from state </p>
      <ul class="product-list">
    <li v-for="item in allProducts" :key="item.id">
      {{ item.name }}   | {{ item.price }}
    </li>
  </ul>
  </div>

</template>

<script>

import { mapGetters } from 'vuex';

export default {

  name: 'ProductState',
  
  computed: mapGetters(["allProducts"]),
}
</script>