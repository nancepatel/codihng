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

.main {
    background-color: #fff;
    border-radius: 15px;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);
    padding: 10px 20px;
    transition: transform 0.2s;
    width: 500px;
    text-align: center;
}

h1 {
    color: #4CAF50;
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

/* button {
        padding: 15px;
        border-radius: 10px;
        margin-top: 15px;
        margin-bottom: 15px;
        border: none;
        color: white;
        cursor: pointer;
        background-color: #4CAF50;
        width: 100%;
        font-size: 16px;
    } */

.wrap {
    display: flex;
    justify-content: center;
    align-items: center;
}
</style>
<template>

    <div class="container mt-3 p-2" align-item="left">
        <div class="row col-12 text-left">
            <div class="card card-primary col-10 p-2">
                <div class="card-header">
                    <h3>{{ formTitle }}</h3>
                </div>
                <div class="form-horizontal">
                    <Form @submit="onSubmit" :validation-schema="validationSchema" enctype="multipart/form-data">
                        <div class="form-group p-2">
                            <label for="username">Username: <span class="text-danger">*</span></label>
                            <Field class="form-control m-2 p-2" name="username" type="text" v-model="name" />
                            <ErrorMessage name="username" class="text-danger" />
                        </div>

                        <div class="form-group p-2">
                            <label for="email">Email: <span class="text-danger">*</span></label>
                            <Field class="form-control m-2 p-2" name="email" type="email" v-model="email" />
                            <ErrorMessage name="email" class="text-danger" />
                        </div>

                        <div class="form-group p-2" v-if="!isEditing">
                            <label for="password">Password: <span class="text-danger">*</span></label>
                            <Field class="form-control m-2 p-2" name="password" type="password"
                                autocomplete="password" />
                            <ErrorMessage name="password" class="text-danger" />
                        </div>

                        <div class="form-group p-2" v-if="!isEditing">
                            <label for="confirmPassword">Confirm Password: <span class="text-danger">*</span></label>
                            <Field class="form-control m-2 p-2" name="confirmPassword" type="password"
                                autocomplete="confirmPassword" />
                            <ErrorMessage name="confirmPassword" class="text-danger" />
                        </div>

                        <div class="form-group p-2">
                            <label for="phone">Mobile Number: <span class="text-danger">*</span></label>
                            <Field class="form-control m-2 p-2" name="phone" type="number" v-model="phone"
                                max-length="10" />
                            <ErrorMessage name="phone" class="text-danger" />
                        </div>
                        <div class="form-group p-2">
                            <label for="image">Image: </label>
                            <Field class="form-control m-2 p-2" name="image" type="file" id="image" />
                            <ErrorMessage name="image" class="text-danger" />
                        </div>
                        <div class="col-2">
                            <img v-if="image" :src="`${storage}` + image" width="80px" height="80px" />
                        </div>

                        <div class="form-group p-2 row">
                            <div class="col-6">
                                <button type="submit" class="btn btn-primary m-2">Submit</button>
                                <button type="reset" class="btn btn-danger m-2">Reset</button>
                            </div>
                        </div>
                    </Form>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useToast } from 'vue-toastification';
import { useStore } from 'vuex';
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';
import api from '@/axios';
import { useRoute } from 'vue-router';
import CryptoJS from 'crypto-js';

const route = useRoute();
const userid = ref(null);
const users = ref([]);
const isEditing = computed(() => !!route.params.id); // Checks if we are in edit mode
const formTitle = computed(() => isEditing.value ? `Edit user ${users.value.name}` : 'Add user with api');

const name = ref('');       //for puting value in form feilds
const email = ref('');
const phone = ref('');
const image = ref('');

const store = useStore();
const toast = useToast();
const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;
const SUPPORTED_FORMATS = ['image/jpg', 'image/jpeg', 'image/gif', 'image/png'];

const validationSchema = computed(() => {
    const baseSchema = {      //for common validstion feilds
        username: yup.string().required('Username is required'),
        phone: yup.string().min(10, 'At least 10').max(10, 'At least 10').matches(phoneRegExp, 'Phone number is not valid').required('Phone is required'),
        email: yup.string().email('Invalid email format').required('Email is required'),
        image: yup.mixed().test(
            'fileFormat',
            'Unsupported file format.',
            (value) => !value || SUPPORTED_FORMATS.includes(value.type) // Handles file format test for image
        ),
    };

    if (!isEditing.value) { // Password required for new users
        return yup.object({
            ...baseSchema,
            password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
            confirmPassword: yup.string()
                .oneOf([yup.ref('password'), null], 'Passwords must match')
                .required('Confirm Password is required'),
        });
    }

    return yup.object(baseSchema); // No password validation needed for editing existing users
});

onMounted(async () => {
    if (isEditing.value) {
        const secretKey = 'YourSecretKey';
        const decryptedBytes = CryptoJS.AES.decrypt(route.params.id, secretKey);
        const decryptedId = decryptedBytes.toString(CryptoJS.enc.Utf8);
        userid.value = decryptedId;
        try {
            let fetch = await api.get(`/user/${userid.value}`);
            users.value = fetch.data;
            name.value = users.value.name;
            email.value = users.value.email; // Corrected typo
            phone.value = users.value.phone;
            image.value = users.value.image;
        } catch (error) {
            console.error("Error fetching user data:", error);
            toast.error("Failed to fetch user data.");
        }
    }
});

const onSubmit = (values) => {

    const payload = new FormData();
    payload.append('name', values.username);
    payload.append('email', values.email);

    // This is managed by the `isEditing` .
    if (!isEditing.value) {
        payload.append('password', values.password);
    }
    payload.append('phone', values.phone);

    if (values.image && values.image[0]) {
        payload.append('image', values.image);
    }

    let action;
    console.log(isEditing.value);
    if (isEditing.value) {

        payload.append('id', userid.value);
        action = store.dispatch('updateUser', payload);
    } else {
        action = store.dispatch('addUser', payload);
    }

    // which holds the promise from either dispatch.
    action.then(() => {
        // toast.success('User updated successfully!');
        // resetForm();
        onMounted();
    })
        .catch(error => {
            console.error("Error submitting form:", error);
            toast.error('Failed to submit form. ' + (error.response?.data?.message || 'Please try again.'));
        });
};
const storage = image.value ? ref(process.env.VUE_APP_STORAGE) : ref(process.env.VUE_APP_STORAGE);
</script>
