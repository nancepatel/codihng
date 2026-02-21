import axios from 'axios';
import { useToast } from 'vue-toastification';
import router from '@/routes';
import http from '@/axios';

const state = {
    user: null,
    token: null
};
const getters = {
    isAuthenticated: state => !!state.token,
    userlog: state => state.user,
};
const actions = {

    async login({ commit },payload) 
    {
        const { email, password } = payload;
        const toast = useToast();      
        try {

            const response = await axios.post(process.env.VUE_APP_API_URL + "login",{ email, password });
                
            if(response.data.message){

                commit('setToken', response.data.token);
                commit('setUser', response.data.user);
                http.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`; 

                router.push('/profile')
                localStorage.setItem('user',response.data.user);
                localStorage.setItem('token',response.data.token);

                toast.success(response.data.message);
            } else{

                toast.error(response.data.error);
            }
        } catch (error) {
            toast.error("An internal error accured");
            console.error(JSON.stringify(error));
        }

    },
    logout({commit}) {
        commit('resetState');
        router.push('/login');
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        // localStorage.setItem('user',null);
        localStorage.setItem('token',null);
    },

};

const mutations = {
    
    resetState (state) {
        state.user=null;
        state.token=null;
    },
    setToken(state, token) {
        state.token = token;
        
    },
    setUser(state, user) {
        state.user = user;

    },
    loginFailure(state) {
        state.token=null;
        state.user=null;

    },
};


export default {
    namespaced: true, // Recommended for modular stores
        state,
        getters,
        actions,
        mutations,
}
