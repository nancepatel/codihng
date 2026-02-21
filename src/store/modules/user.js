import { useToast } from 'vue-toastification';
// import { useStore } from 'vuex';
import api from '@/axios';

// const store = useStore();
const toast = useToast();

const state = {
    users: [],
    add:[],
    edit:[]
};

const getters = {
    allUsers: state => state.users,
};

const actions = {

    async getUsers({ commit }) {

        try {
            let res = await api.get("/user");
            // On success, commit the data and show a success toast
            commit("setUsers", res.data);

        } catch (error) {
            // On error, show an error toast and log the full error
            toast.error(error.message);
            // console.error("Error fetching users:", error);
        }
    },

    async addUser({ commit },payload) {
        

        const toast = useToast();
        try {
            const response = await api.post("/add-user", payload, {
                headers: {
                'Content-Type': 'multipart/form-data'/* , Authorization: `Bearer ${store.state.login.token}` */ // Important for FormData
                }
            });

            commit('addRequest', response.data);

            if(response.data.error){

                toast.error(JSON.stringify(response.data.error));

            }else {
                toast.success(JSON.stringify(response.data));
            }
            
        } catch (error) {
            // Handle error
            toast.error(error.message)

        }

    },
    async updateUser({ commit },payload) {
        

        const toast = useToast();
        try {
            const response = await api.post("/edit-user", payload, {
                headers: {
                    'Content-Type': 'multipart/form-data'/* , Authorization: `Bearer ${store.state.login.token}` */ // Important for FormData
                }
            });

            commit('editRequest', response.data);

            if(response.data.error){

                toast.error(response.data.error);

            }else {
                toast.success(response.data.success);
            }
            
        } catch (error) {
        // Handle error
            toast.error(error.message)

        }

    }
};

const mutations = {
    setUsers: (state, users) => (state.users = users),
    addRequest: (state, add) => (state.add = add),
    editRequest:(state, edit) => (state.edit =edit)
};


export default {
    state, getters, actions, mutations
}
