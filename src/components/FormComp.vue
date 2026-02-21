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
    <!-- <div v-if="error" class="">
        <span v-for="n in error" :key="n">
            <li>{{ n }}</li> 
        </span>
    </div> -->
    <div class="container" align-item="left">
        <div class="row col-12 text-left">
            <div class="card card-primary col-10 p-2">
                <div class="card-header">
                    <h3>Add user with api</h3>
                    <!-- <span v-pre>{{ this will not be compiled }}</span> -->
                </div>
                <div class="form-horizontal">
                     <Form @submit="onSubmit" :validation-schema="registrationSchema" enctype="multipart/form-data">
                        <div class="form-group p-2">
                            <label for="username">Username: <span class="text-danger">*</span></label>
                            <Field class="form-control m-2 p-2" name="username" type="text" />
                            <ErrorMessage name="username" class="text-danger" />
                        </div>

                        <div class="form-group p-2">
                            <label for="email">Email: <span class="text-danger">*</span></label>
                            <Field class="form-control m-2 p-2" name="email" type="email" />
                            <ErrorMessage name="email" class="text-danger" />
                        </div>

                        <div class="form-group p-2">
                            <label for="password">Password: <span class="text-danger">*</span></label>
                            <Field class="form-control m-2 p-2" name="password" type="password" />
                            <ErrorMessage name="password" class="text-danger" />
                        </div>

                        <div class="form-group p-2">
                            <label for="confirmPassword">Confirm Password: <span class="text-danger">*</span></label>
                            <Field class="form-control m-2 p-2" name="confirmPassword" type="password" />
                            <ErrorMessage name="confirmPassword" class="text-danger" />
                        </div>
                        <div class="form-group p-2">
                            <label for="phone">Mobile Number: <span class="text-danger">*</span></label>
                            <Field class="form-control m-2 p-2" name="phone" type="number" max-length="10"/>
                            <ErrorMessage name="phone" class="text-danger" />
                        </div>
                        <div class="form-group p-2">
                            <label for="image">Image: </label>
                            <Field class="form-control m-2 p-2" name="image" type="file" id="image"/>
                            <ErrorMessage name="image" class="text-danger" />
                        </div>

                        <div class="form-group p-2 row">
                          <div class="col-6">
                            <button type="submit" class="btn btn-primary m-2">Submit</button>
                        <!-- </div> -->
                        <!-- <div class="col-6"> -->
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
import { useToast } from 'vue-toastification';
import { useStore } from 'vuex';
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';

const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;
const SUPPORTED_FORMATS = ['image/jpg', 'image/jpeg', 'image/gif', 'image/png'];

const registrationSchema = yup.object({
  username: yup.string().required('Username is required'),
  phone: yup.string().matches(phoneRegExp, 'Phone number is not valid').required('Phone is required'),
  email: yup.string().email('Invalid email format').required('Email is required'),
  password: yup.string().min(4, 'Password must be at least 4 characters').required('Password is required'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Confirm Password is required'),
  image: yup.mixed()/* .required('A file is required.') */.test(
    'fileFormat',
    'Unsupported file format.',
    (value) => value && SUPPORTED_FORMATS.includes(value.type)
  ),
});

const store = useStore();
const toast = useToast();

const onSubmit = (values, { resetForm }) => {

    const payload = new FormData();
    payload.append('name', values.username);
    payload.append('email', values.email);
    payload.append('password', values.password);
    payload.append('phone', values.phone);
    payload.append('image', values.image);
    
    // Dispatch the action with the FormData payload
    store.dispatch('addUser', payload)
    .then(() => {
        // Reset the form on successful submission
        resetForm();
    })
    .catch(error => {

        console.error("Error adding user:", error);
        toast.error(error);
        // Handle submission errors
    });
};

</script>
