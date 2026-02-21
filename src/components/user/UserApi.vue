<template>
    <div class="container mt-3 p-2">
        <div class="row col-12">
            <div class="card col-10 p-2">
                <div class="card-header">
                    <h3>Users from Api</h3>
                    <!-- <router-link class="btn btn-primary" aria-current="page" to="/add-user">Add user</router-link> -->
                </div>

                <div class="table-responsive">
                    <table class="table table-responsive" id="myTable">
                        <thead>
                            <tr>
                                <!-- <th>ID: </th> -->
                                <th>Name</th>
                                <th>Email</th>
                                <th>Mobile no</th>
                                <th>Registered on</th>
                                <th>Image</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="item in users" :key="item.id">
                                <!-- <td>{{ item.id }} - selected: {{ item.id === selected }}</td> -->
                                <td>{{ item.name }}</td>
                                <td>{{ item.email }}</td>
                                <td>{{ item.phone }}</td>
                                <td>{{ item.created_at }}</td>
                                <td>
                                    <img v-if="item.image" :src="url + item.image" width="50px" />
                                </td>
                                <td>
                                    <router-link :to="getEditRouteParams(item.id)" class="btn btn-primary">
                                        edit User
                                    </router-link><span class="clearflex"></span>

                                    <button class="btn btn-danger" @click="deleteuser(item.id)">delete</button>
                                </td>
                            </tr>

                        </tbody>
                    </table>
                    <div v-if="error === null || error === ''" class="badge bg-warning"> {{ error }} </div>
                </div>

            </div>
        </div>
    </div>
</template>
<script setup>
// import DataTable from 'datatables.net-vue3';
// import DataTablesCore from 'datatables.net-dt';
import api from '@/axios';
import { ref, onMounted } from 'vue';
import CryptoJS from 'crypto-js';

var users = ref([]);
var error = ref('');
// tableData: [],
// message:'',
let url = ref('');
onMounted(async () => {
    users.value = fetchData();
    url.value = process.env.VUE_APP_STORAGE;
})
const deleteuser = (async id => {
    if (confirm("Are you sure you want to delete this item? This action cannot be undone.")) {
        const destroy = await api.get("delete-user/" + id);

        if (destroy.data.success) {
            alert("Success: " + destroy.data.success);
            users.value = fetchData();
        } else {
            alert("Error: " + destroy.data.error);
        }
    } else {
        // If the user clicks "Cancel" (false), do nothing
        users.value = fetchData();
    }
});
const fetchData = (async () => {
    try {
        let res = await api.get("user/"); // Replace with your API endpoint
        users.value = res.data; // Assuming your API returns an array of objects

    } catch (error) {
        error.value = error;
        console.log('Error fetching data:', error);
    }

});

const getEditRouteParams = (id => {
    // Make sure CryptoJS and secretKey are accessible in your script scope
    const secretKey = 'YourSecretKey';  // Define or import your key
    const encryptedId = CryptoJS.AES.encrypt(id.toString(), secretKey).toString();

    return {
        name: 'add-user',
        params: { id: encryptedId }
    };
});
</script>