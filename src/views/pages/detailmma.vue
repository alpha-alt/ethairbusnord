<template>
<div>
    
<h3 class="warning">{{ warning1 }}</h3>
<h3 class="warning">{{ warning2 }}</h3>
<h3 class="warning">{{ warning3 }}</h3>

</div>

    </template>
    
    <script>
    import db from './firebase.js'
    import { collection,getDocs,doc,getDoc,addDoc,updateDoc, query, where, onSnapshot,setDoc} from "firebase/firestore";
    
    
    export default {
    
    created(){
    this.passeddata=this.$route.params.id
    console.log("passed data "+this.passeddata)
    this.click()
    },
    
    
    methods :{
    
    async click(){
       this.text2="dung"
    try{
        const washingtonRef = doc(db, "data/mmacontents/list", this.passeddata);
        const docSnap = await getDoc(washingtonRef);

if (docSnap.exists()) {
    console.log("got the document"+docSnap.data().warning1)
  this.warning1=docSnap.data().warning1
  this.warning2=docSnap.data().warning2
  this.warning3=docSnap.data().warning3
} else {
  // docSnap.data() will be undefined in this case
  console.log("No such document!");
}
  this.text2=docSnap.data().name
    }catch(e){
      
    }
    


    
    },
    
    
},
data(){
    
    return{
        warning1:"",
        warning2:"",
        warning3:"",
        text2:"love",
        passeddata:""
    }
}

    }
    
    
    
    </script>
    
    <style scoped>

    .warning{

        color:red;
    }
    </style>