const state = {
    products:[
    {
        id:1,
        name:"p1",
        price:100
    },
    {
        id:2,
        name:"p2",
        price:200
    },
    {
        id:3,
        name:"p3",
        price:300
    },
]
};
const getters={
    allProducts: state =>state.products 
};
const actions={};
const mutations={};


export default { 
    state, getters, actions, mutations
}
