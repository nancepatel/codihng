import { createStore } from 'vuex'
import products from './modules/product'
import users from './modules/user'
import login from './modules/login'

import createPersistedState from "vuex-persistedstate";

export default createStore({

  // state: {
    
  // },
  // getters: {
  // },

  // mutations: {

  // },

  // actions: {
  // },

  modules: {
    products,users,login
  },
  
  plugins: [createPersistedState({
    paths: ['login.user', 'login.token'],
  })],
  
})
