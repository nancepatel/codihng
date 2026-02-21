<template>

  <div class="container">
    <div class="row col-12">
      <div class="card p-2 mt-2">
        <div class="card-header">
          <div class="float-left p-3">
            <h3 class="text-dark">Users</h3>
          </div>
          <div class="float-right">
            <button @click="openModal" class="btn btn-primary">Add User</button>
          </div>
        </div>

        <BTable striped hover responsive="md" :fields="fields" :current-page="currentPage" :per-page="perPage"
          :filter="filter" :filter-included-fields="filterOn" :sort-direction="sortBy" stacked="md" show-empty small
          @filtered="onFiltered" :items="items">
          <template #cell(index)="data">
            {{ data.index + 1 }}
          </template>

          <template #cell(name)="data">
            <b>{{ data.value.toUpperCase() }}</b>
          </template>

          <template #cell(image)="data">
            <img v-if="data.value" :src="url + data.value" width="50px" />
          </template>

          <template #cell(editid)="data">
            <button @click="openModal(data.item)" class="btn btn-success me-2">Edit</button>
            <span class="clearflex"></span>

            <button class="btn btn-danger me-2" @click="deleteuser(data.value)">Delete</button>
          </template>

          <template #cell(emailphone)="data">
            <p>{{ data.item.phone }} - {{ data.item.email }}</p>
          </template>

          <template #cell(created_at)="data">
            <p :title="data.value.slice(0, 19).replace('T', '  ')">{{ getDate(data.value.slice(0, 10)) }}</p>
          </template>

          <template #cell(updated_at)="data">
            <p :title="data.value.slice(0, 19).replace('T', '  ')">{{ data.value.slice(0, 10) }}</p>
          </template>
        </BTable>


      </div>
      <div class="col-md-12">
        <b-pagination v-model="currentPage" :total-rows="totalRows" :per-page="perPage" :page-options="pageOptions"
          class="mt-3"></b-pagination>
      </div>
    </div>
  </div>
  <!-- User ADD/Update Modal -->
  <addUser ref="modalRef"></addUser>

</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useStore } from 'vuex';
// import CryptoJS from 'crypto-js';
import { BTable, BPagination } from 'bootstrap-vue-next';
import addUser from './AddUser.vue';

// --------------- Table Setup ----------------
const fields = [
  { key: 'index', label: '#', sortable: true },
  { key: 'name', sortable: true },
  { key: 'emailphone', label: 'Contact' },
  { key: 'created_at', label: 'Registered on', sortable: true },
  { key: 'updated_at', label: 'Updated on', sortable: true },
  { key: 'image', label: 'Image', sortable: true },
  { key: 'editid', label: 'Action', sortable: false },
];

const totalRows = ref(0);
const currentPage = ref(1);
const perPage = ref(10);
const pageOptions = [5, 10, 15, { value: 100, text: 'Show a lot' }];
const sortBy = ref('asc');
const filter = ref('');
const filterOn = ['name'];
const items = ref([]);
const url = ref(process.env.VUE_APP_STORAGE || '');

const store = useStore();

// Fetch users on mounted
onMounted(async () => {
  await store.dispatch('getUsers');
  items.value = store.getters.allUsers.map((user, index) => ({
    ...user,
    index: index + 1
  }));
  totalRows.value = items.value.length;
});

const getDate = (datetime) => {
  return new Date(datetime).toJSON().slice(0, 10).replace(/-/g, '/');
};

const onFiltered = () => {
  // optional, called when table filter changes
};

// function getEditRouteParams(id) {
//   const secretKey = 'YourSecretKey'; // keep this safe
//   const encryptedId = CryptoJS.AES.encrypt(id.toString(), secretKey).toString();

//   return {
//     name: 'add-user',
//     params: { id: encryptedId }
//   };
// }
const modalRef = ref(null);
const openModal = (item) => {

  // Call the exposed showModal method from the child component
  modalRef.value?.showModal(item);
};
</script>