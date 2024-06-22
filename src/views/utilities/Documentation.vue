<template>
    <div class="card">
        <h3>settings</h3>

        <Button v-if=" email!= 'Guest'" @click="logout()" label="logout" class="mr-2 mb-2">Logout ({{ email }})</Button>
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
                <p  class="bg-primary border-round p-3">your chosen aircraft <a href="https://github.com/primefaces/sakai-nuxt" class="font-bold bg-primary hover:underline"> </a> {{listboxValue.name}}  
                which is a family of {{ listboxValue.code }}</p>
        
                <h5>Boeing aircraft </h5>
                <Listbox @click="calllist()" v-model="listboxValue" :options="listboxValues" optionLabel="name" :filter="true" listStyle="max-height:250px" />

                <Button v-if="email != 'Guest' || email != ' '" @click="adddata()" label="Update" class="mr-2 mb-2"></Button>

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
console.log('created called')
this.auth()
},


methods :{

    async auth(){
        const auth = getAuth();
onAuthStateChanged(auth, (user) => {
  if (user) {
    this.email=auth.currentUser.email
    // User is signed in, see docs for a list of available properties
    // https://firebase.google.com/docs/reference/js/auth.user
    const uid = user.uid;
    console.log("usser dat is "+this.email)
    this.emailfinal=this.email.split('@')[0]
    // ...
  } else {
    // User is signed out
    // ...
    this.email="Guest"
 
  }
});

    },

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

if(this.listboxValue.code=='AIRBUS'){

    this.radioValue='airbus'
}
if(this.listboxValue.code=='BOEING200'){

this.radioValue='boeing200'
}
if(this.listboxValue.code=='BOEING300'){

this.radioValue='boeing300'
}
if(this.listboxValue.code=='BOEINGF'){

this.radioValue='boeingf'
}
},
    

async adddata(){
    this.holderstatus="";
try{

    const washingtonRef = doc(db, "data", "users");
    

    // Set the "capital" field of the city 'DC'
    await updateDoc(washingtonRef, {
              [this.emailfinal]:this.radioValue
    });

this.holderstatus="success"
location.reload()
}catch(e){
    console.log(e)
    this.holderstatus=e

}
  


},


},
data(){

    return{
        email:" ",
        emailfinal:"",
        listboxValue:[{name:'',code:''}],
           listboxValues:[   { name: 'ET-ATQ', code: 'AIRBUS' },
    { name: 'ET-ATR', code: 'AIRBUS' },
    { name: 'ET-ATY', code: 'AIRBUS' },
    { name: 'ET-AUA', code: 'AIRBUS' },
    { name: 'ET-AUB', code: 'AIRBUS' },
    { name: 'ET-AUC', code: 'AIRBUS' },
    { name: 'ET-AVB', code: 'AIRBUS' },
    { name: 'ET-AVC', code: 'AIRBUS' },
    { name: 'ET-AVD', code: 'AIRBUS' },
    { name: 'ET-AWM', code: 'AIRBUS' },
    { name: 'ET-AWN', code: 'AIRBUS' },
    { name: 'ET-AWO', code: 'AIRBUS' },
    { name: 'ET-AWP', code: 'AIRBUS' },
    { name: 'ET-AYA', code: 'AIRBUS' },
    { name: 'ET-AYB', code: 'AIRBUS' },
    { name: 'ET-AYM', code: 'AIRBUS' },
    { name: 'ET-AYN', code: 'AIRBUS' },
    { name: 'ET-AZI', code: 'AIRBUS' },
    { name: 'ET-AZN', code: 'AIRBUS' },
    { name: 'ET-ANN', code: 'BOEING200' },
    { name: 'ET-ANO', code: 'BOEING200' },
    { name: 'ET-ANP', code: 'BOEING200' },
    { name: 'ET-ANQ', code: 'BOEING200' },
    { name: 'ET-ANR', code: 'BOEING200' },
    { name: 'ET-AQL', code: 'BOEING200' },
    { name: 'ET-APX', code: 'BOEING300' },
    { name: 'ET-APY', code: 'BOEING300' },
    { name: 'ET-ASK', code: 'BOEING300' },
    { name: 'ET-ASL', code: 'BOEING300' },
    { name: 'ET-APS', code: 'BOEINGF' },
    { name: 'ET-APU', code: 'BOEINGF' },
    { name: 'ET-ARI', code: 'BOEINGF' },
    { name: 'ET-ARJ', code: 'BOEINGF' },
    { name: 'ET-ARK', code: 'BOEINGF' },
    { name: 'ET-AVN', code: 'BOEINGF' },
    { name: 'ET-AVQ', code: 'BOEINGF' },
    { name: 'ET-AVT', code: 'BOEINGF' },
    { name: 'ET-AWE', code: 'BOEINGF' },
    { name: 'ET-BAA', code: 'BOEINGF' },
   
    ],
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