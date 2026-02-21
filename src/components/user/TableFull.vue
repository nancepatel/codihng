<template>
    <div class="container mt-3 p-2" align-item="left">
        <div class="row col-12 text-left">
            <div class="card col-10 p-2">
                <div class="card-header">
                    <h3>Edit user with api</h3>
                </div>
                <div class="form-horizontal">
                    <form id="uploadForm" @submit.prevent="updateuser" role="form" enctype=multipart/form-data>
                      <div class="form-group p-2 m-2">
                        <label class="text-left">Name <span class="text-danger">*</span></label>
                        <input type="text" class="form-control" name="uname" v-model="uname"/>
                      </div>
                      <div class="form-group p-2 m-2">
                        <label class="text-justify">Email <span class="text-danger">*</span></label>
                        <input type="email" class="form-control" name="email" v-model="email" required/>
                      </div>
                      <div class="form-group p-2 m-2">
                        <label class="text-justify">Phone <span class="text-danger">*</span></label>
                        <input type="text" class="form-control" name="phone" v-model="phone" required/>
                      </div>

                      <div class="form-group p-2 m-2 row">
                        <div class="col-6">
                            <label for="image">Image <span class="text-danger">*</span></label>
                            <input type="file" class="form-control" @change="handleFileUpload" id="image" ref="fileInput"/>
                        </div>
                        <div class="col-2">
                            <img v-if="image" :src="'http://127.0.0.1:8000/storage/'+image" width="80px" height="80px"/>
                        </div>
                      </div>

                      <div class="form-group p-2 m-2">
                        <button class="btn btn-primary">Submit</button>
                      </div>
                    </form>
                </div>
            </div>
        </div>
    </div>

</template>
<script>
import { useRoute } from 'vue-router';
import axios from 'axios';
import api from '@/axios';

    export default {
        name: 'edit-user',
        data(){
            return{
               form: {
                id:NaN,
                uname: '',
                email:'',
                phone:'',
                
            }, 
                // error:[],
                params:null,
                image:'',
                uploaded_image:null,
                
            }
        },
        async mounted(){
            this.id =0;
            const route = useRoute()
            this.params = route.params;
            this.id = this.params.id;
            console.log("user id: ",this.id);
            let fetch = await api.get("/user/"+this.id);
            this.users = fetch.data;
            this.uname = this.users.name;
            this.phone= this.users.phone;
            this.email= this.users.email;
            this.image= this.users.image;

        },
        methods:{

            handleFileUpload(event){
                const selectedFile = event.target.files[0];
                // this.uploaded_image = selectedFile;
                console.log(selectedFile);
            },
            
            async updateuser() {
                //  Get references to your image input and other data
                this.uploaded_image = document.getElementById('image').files[0];
                    console.log("imageFile: ",this.uploaded_image);

            try {
                //  Create a new FormData object
                const formData = new FormData();

                //  Append your data to the FormData object
                formData.append('id', this.id);
                formData.append('name', this.uname);
                formData.append('email', this.email);
                formData.append('phone', this.phone);
               
                //  Send the request with the FormData object
          
                //  Append the image file. The name 'image' must match the key your server expects.
                if (this.uploaded_image) {
                    formData.append('image', this.uploaded_image);
                } /* else{
                    formData.append('image',null)
                } */

                for (const pair of formData.entries()) {
                    console.log("FORM ",pair[0], pair[1]);
                }

                const res = await axios.post(process.env.VUE_APP_API_URL + 'edit-user', formData/* , {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                } */);

                if (res.data.success) {

                    console.log("data",res.data);
                    alert(res.data.success);
                } else {
                    alert(res.data.error);
                }
            } catch (error) {
                // console.error('Error:', error);
                alert('An error :'+error);
            }
            },
            errorCaptured(err, instance, info) {
                this.users;
                console.error('Error in child component:', err, instance, info);
                alert('An error occurred:'+err);
            },

        }
    }

</script>