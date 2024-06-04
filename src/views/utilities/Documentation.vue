<template>
    <div class="card">
        <h3>settings</h3>

        <Button v-if="email!= 'Guest'" @click="logout()" label="logout" class="mr-2 mb-2">Logout ({{ email }})</Button>
        <h5>Choose aircraft</h5>
                <div class="grid">
                    <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option1" name="option" value="airbus" v-model="radioValue" />
                            <label for="option1">Airbus 350</label>
                        </div>
                    </div>
                    <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option2" name="option" value="boeing200" v-model="radioValue" />
                            <label for="option2">Boeing 777 200lr</label>
                        </div>
                    </div>
                    <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option3" name="option" value="boeing300" v-model="radioValue" />
                            <label for="option3">Boeing 777 300er</label>
                        </div>
                    </div>
                    <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option3" name="option" value="boeingf" v-model="radioValue" />
                            <label for="option3">Boeing Freighter</label>
                        </div>
                    </div>
                    <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option3" name="option" value="choosebyname" v-model="radioValue" />
                            <label for="option3">choose by name</label>
                        </div>
                    </div>
                </div>
                <p  class="bg-primary border-round p-3">your chosen aircraft <a href="https://github.com/primefaces/sakai-nuxt" class="font-bold bg-primary hover:underline"> </a> {{listboxValue.name}} </p>
        
                <h5>Boeing aircraft </h5>
                <Listbox @click="calllist()" v-model="listboxValue" :options="listboxValues" optionLabel="name" :filter="true" />

                <Button @click="adddata()" label="Update" class="mr-2 mb-2"></Button>

                {{ holderstatus }}
    </div>
</template>

<style lang="scss" scoped>
@media screen and (max-width: 991px) {
    .video-container {
        position: relative;
        width: 100%;
        height: 0;
        padding-bottom: 56.25%;

        iframe {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
        }
    }
}
</style>
<script>
    
import { RouterLink, routerKey } from 'vue-router';
import db from './firebase.js'
import { collection,getDocs,doc,getDoc,addDoc,updateDoc, query, where, onSnapshot,setDoc} from "firebase/firestore";

import { getAuth,onAuthStateChanged, signOut } from "firebase/auth";



export default {

async created (){

    const auth = getAuth();
const user = auth.currentUser;
if (user !== null) {
  // The user object has basic properties such as display name, email, etc.


 this.email=user.email
}else{
    this.email="Guest"
}
},


methods :{


logout(){
    const auth = getAuth();
signOut(auth).then(() => {
  // Sign-out successful.
}).catch((error) => {
  // An error happened.
});

},
calllist(){
console.log("list is clicked")

if(this.listboxValue.name=='ET-ANQ'){

    this.radioValue='boeing200'
}

},
    

async adddata(){
    this.holderstatus="";
try{

    const washingtonRef = doc(db, "data", "aircraft");
    

    // Set the "capital" field of the city 'DC'
    await updateDoc(washingtonRef, {
              status:this.radioValue
    });

this.holderstatus="success"
location.reload()
}catch(e){
    
    this.holderstatus=this.error

}
  


},


},
data(){

    return{
        email:"",
        listboxValue:[{name:'',code:''}],
           listboxValues:[   { name: 'ET-ANN', code: 'NY' },
    { name: 'ET-ANO', code: 'RM' },
    { name: 'ET-ANP', code: 'LDN' },
    { name: 'ET-ANQ', code: 'IST' },
    { name: 'ET-ANR', code: 'PRS' }],
        radioValue:"airbus",
        success:"",
        error:"error",
        holderstatus:"",
        lastdata:0,
        input1:"",
        input2:"",
        input3:"",
        input4:"",
        input5:"",
        input6:"",
        warning1:"",
        warning2:"",
        warning3:"",
        arrayhead:"",
        test:[],
        fruits:[{name:"love",age:"23"},{name:"dung",age:"24"},{name:"bang",age:"26"}],
        fruits2:{love:{name:"love",age:"23"},you:{name:"dung",age:"24"},very:{name:"bang",age:"26"}},
        finalholderarray:[],
        search:"",
        sizeofmatched:0
    }
}


}



</script>