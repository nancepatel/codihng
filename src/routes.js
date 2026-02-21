import {createWebHistory,createRouter} from 'vue-router'

import ParentC from './components/ParentComp.vue';
import PageNotFound from './components/PageNotFound.vue';
import UserApi from './components/user/UserApi.vue'
import AddUser from './components/user/AddUser.vue';
import ExampleC from './components/ExComp.vue'
import Edituser from './components/user/Edituser.vue';
import Datatable_UI from './components/Datatable_UI.vue';
import UserState from './components/user/UserState.vue';
// import LogOut from './components/LogOut.vue';
import ProductState from './components/ProductState.vue';
import LoginLayout from './components/layouts/LoginLayout.vue';
import DashboardLayout from './components/layouts/DashboardLayout.vue';
import UserProfile from './components/user/UserProfile.vue';
// import TableFull from './components/user/TableFull.vue';
import store from './store';
import FormComp from './components/FormComp.vue';
import { useToast } from 'vue-toastification';
const toast = useToast();

const router = createRouter({
    history: createWebHistory(),
    mode: 'history',
    linkActiveClass: 'active',
    routes: [
        {
            path: '/login',
            name: 'Login',
            component:LoginLayout,
            meta: { requiresAuth: false },
        },
        {
            path: '/',
            name: 'DashboardLayout',
            component:DashboardLayout,
            meta: { requiresAuth: true },
            children: [
                {
                name:'Parent-C',
                path:'',
                component:ParentC,

            }]
        },
        { 
            name:'Users',
            path:'/user',
            component:UserApi,
            meta: { requiresAuth: true },
        },
        { 
            name:'add-user',
            path:'/add-user/:id?',
            component:AddUser,
            meta: { requiresAuth: true },
        },
        {
            name:'edit-user',
            path:'/edit-user/:id?',
            component:Edituser,
            meta: { requiresAuth: true },
        },
        // {
        //     name:'Table-ex',
        //     path:'/ex-table',
        //     component:TableFull,
        //     meta: { requiresAuth: true },
        // },
        { 
            name:'ProductState',
            path:'/product',
            component:ProductState,
            meta: { requiresAuth: true },

        }, 
        { 
            name:'Example-C',
            path:'/ex',
            component:ExampleC,
            meta: { requiresAuth: true },
        },
        {
            name:'DataTable',
            path:'/new',
            component:Datatable_UI,
            meta: { requiresAuth: true },
        },  
        {
            name:'User State',
            path:'/user-state',
            component:UserState,
            meta: { requiresAuth: true },
        },
        {
            name:'Profile',
            path:'/profile',
            component:UserProfile,
            meta: { requiresAuth: true },
        },
        {
            name:'404',
            path:'/:pathMatch(.*)*',
            component:PageNotFound,
            meta: { requiresAuth: true },
        },
        {
            name:"Form",
            path:'/form',
            component:FormComp,
            meta: { requiresAuth: true },

        },
        {
            name:'logout',
            path:'/logout',
            meta: { requiresAuth: true },
            beforeEnter: () => {
                if(store.dispatch('login/logout')){
                    localStorage.clear();
                    toast.success("logout successfully");
                } else {
                    toast.error("Error in logout");
                }
            },
        },
    ],
});

    router.beforeEach((to, from, next) => {

      const isAuthenticated = store.getters['login/isAuthenticated'] // authentication check logic

      if (to.meta.requiresAuth && !isAuthenticated) {
        // Only redirect if the target route requires authentication and the user is not authenticated
        next('/login');

      } else if (to.path === '/login' && isAuthenticated) {
        
            next('/'); // or a different appropriate route
        
      } else {
        next(); // Proceed with the navigation
      }
    });


export default router;