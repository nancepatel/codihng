import '@babel/polyfill'
import 'mutationobserver-shim'
import Toast from 'vue-toastification';
import 'vue-toastification/dist/index.css'
import router from './routes';
import store from './store'
import CryptoJS from 'crypto-js'; // Store securely, not directly in code for production

import * as vue from 'vue';
import App from './App.vue';
import BootstrapVueNextResolver from 'bootstrap-vue-next';

import 'bootstrap/dist/css/bootstrap.css'; // Bootstrap CSS
import 'bootstrap-vue-next/dist/bootstrap-vue-next.css';
import { bootstrapPlugin } from 'bootstrap-vue-next';

const app = vue.createApp(App);
app.config.globalProperties.$CryptoJS = CryptoJS;

app.use(BootstrapVueNextResolver);
app.use(bootstrapPlugin)
app.use(router);
app.use(store);
app.use(Toast);
app.mount('#app'); 