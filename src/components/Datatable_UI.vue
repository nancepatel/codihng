<template>
  <b-container>
    <b-row class="m-3 p-4 g-4">
      <b-card>
        <h1>b-card</h1>
      </b-card>
      <b-card>
        <h3>b-card2</h3>
        <!-- <b-form @submit="onSubmit" @reset="onReset" v-if="show"> -->
        <b-form v-if="show">
          <b-button type="submit" variant="primary" class="m-2 p-2">Submit <i class="bi bi-arrow-right"></i></b-button>
          <b-button type="reset" variant="danger" class="m-2 p-2">Reset</b-button>
        </b-form>
      </b-card>
    </b-row>
  </b-container>
</template>
<script>
import { BContainer,BCard,BRow,BButton,BForm  } from 'bootstrap-vue-next';

export default {
  name:'DataTable_UI',
  components:{
    BContainer,BCard,BRow,BButton,BForm
  },
  data(){
    return {
        form: {
          email: '',
          name: '',
          food: null,
          checked: []
        },
        foods: [{ text: 'Select One', value: null }, 'Carrots', 'Beans', 'Tomatoes', 'Corn'],
        show: true
      }
  }
}
</script>
<!-- <template>
  <Form @submit="onSubmit" :validation-schema="registrationSchema">
    <div>
      <label for="username">Username:</label>
      <Field name="username" type="text" />
      <ErrorMessage name="username" class="error-message" />
    </div>

    <div>
      <label for="email">Email:</label>
      <Field name="email" type="email" />
      <ErrorMessage name="email" class="error-message" />
    </div>

    <div>
      <label for="password">Password:</label>
      <Field name="password" type="password" autocomplete="password" />
      <ErrorMessage name="password" class="error-message" />
    </div>

    <div>
      <label for="confirmPassword">Confirm Password:</label>
      <Field name="confirmPassword" type="password" autocomplete="confirmPassword" />
      <ErrorMessage name="confirmPassword" class="error-message" />
    </div>

    <button type="submit">Register</button>
  </Form>
</template>

<script>
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';

const registrationSchema = yup.object({
  username: yup.string().required('Username is required'),
  email: yup.string().email('Invalid email format').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Confirm Password is required'),
});
export default {
  components: {
    Form,
    Field,
    ErrorMessage,
  },
  setup() {
    const onSubmit = (values) => {
      console.log('Form submitted with:', values);
      alert(JSON.stringify(values.email))
      // Handle registration logic here (e.g., API call)
      
    };

    return {
      registrationSchema,
      onSubmit,
    };
  },
};
</script>

<style scoped>
.error-message {
  color: red;
  font-size: 0.8em;
}
</style>
 -->
