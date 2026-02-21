<style scoped>
body {
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: sans-serif;
    line-height: 1.5;
    min-height: 100vh;
    background: #f3f3f3;
    flex-direction: column;
    margin: 0;
}

.LoginLayout {
    background-color: #fff;
    border-radius: 15px;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);
    padding: 10px 20px;
    transition: transform 0.2s;
    width: 500px;
    text-align: center;
}

h1 {
    color: #0d6efd;
}

label {
    display: block;
    width: 100%;
    margin-top: 10px;
    margin-bottom: 5px;
    text-align: left;
    color: #555;
    font-weight: bold;
}

input {
    display: block;
    width: 100%;
    margin-bottom: 15px;
    padding: 10px;
    box-sizing: border-box;
    border: 1px solid #ddd;
    border-radius: 5px;
}

.wrap {
    display: flex;
    justify-content: center;
    align-items: center;
}
</style>
<template>

    <body>
        <div class="LoginLayout">
            <h1>Vue’s</h1>
            <h3>Enter your login credentials</h3>
            <Form @submit="doLogin" method="post" :validation-schema="loginAtionSchema">

                <div class="form-group">
                    <label for="email">Email <span class="text-danger">*</span></label>
                    <div class="input-group mb-3">
                        <Field type="email" class="form-control" id="email" name="email" placeholder="Enter your Email"
                            v-model="email" />
                        <span class="input-group-text" id="basic-addon1"><i class="bi bi-envelope"></i></span>
                    </div>
                    <ErrorMessage name="email" class="text-danger text-sm" />
                </div>
                <div class="form-group">
                    <label for="password">Password <span class="text-danger">*</span></label>
                    <div class="input-group mb-3">
                        <Field :type="passwordField" class="form-control" id="password" name="password"
                            placeholder="Enter your Password" v-model="password" autocomplete="password"
                            aria-label="Password" aria-describedby="basic-addon1" />
                        <span class="input-group-text" id="basic-addon1" @click="togglePasswordVisibility"><i
                                class="bi "
                                :class="passwordField === 'password' ? 'bi-eye-slash' : 'bi-eye'"></i></span><!-- Example icon -->
                    </div>
                    <ErrorMessage name="password" class="text-danger text-sm" />
                </div>

                <div class="wrap mt-3 p-1">
                    <!-- <router-link to="/home"> --><button
                        class="btn btn-primary btn-md form-control mb-3 p-1">Login</button><!-- </router-link >-->

                </div>
            </Form>
            <!-- <p>Not registered?
                <a href="#" style="text-decoration: none;">
                    <router-link v-if="isLoggedIn" to="/home">Logged in as: {{ user.username }}</router-link>
                </a>
            </p> -->
        </div>
    </body>
</template>

<script setup>
import { ref } from 'vue';
import { useStore } from 'vuex';
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';
import { useToast } from 'vue-toastification';

const email = ref('');
const password = ref('');
const passwordField = ref('password');
const toast = useToast();

const store = useStore();
const loginAtionSchema = yup.object({
    email: yup.string().email('Invalid email format').required('Email is required'),
    password: yup.string().required('Password is required')
})

const doLogin = () => {

    store.dispatch('login/login', ({ email: email.value, password: password.value }))
        .catch(error => {

            console.log("Error login user:", error);
            toast.error(error);
            // Handle submission errors
        });
}
function togglePasswordVisibility() {
    passwordField.value = passwordField.value === 'password' ? 'text' : 'password';
}
</script>