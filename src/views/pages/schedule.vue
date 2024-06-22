<template>
  
  <vue-barcode value="Hello, World!"></vue-barcode>
<h6>Today :  {{ dateholder }}</h6>
    <parent :hellow=data />
 
    

</template>
<script>
import parent from"./parent.vue"
import json from "./customers-large.json"
import { collection,getDocs,doc,getDoc,addDoc,updateDoc, query, where, onSnapshot,setDoc} from "firebase/firestore";
 import db from './firebase.js'
export default {
created(){
  this.click()
 this.currentDate()
},
  

  methods:{
    currentDate(){

      const today = new Date();
//this.dateholder=''+today.getDay()+'/'+today.getMonth()+'/' +today.getFullYear()
// Getting full month name (e.g. "September")
this.dateholder = today.toLocaleString('default', { month: 'long' })+'/'+today.getUTCDate()+'/'+today.getFullYear()


if ("June/8/2024" > this.dateholder) {
  console.log("Date 1 is greater than Date 2");
} else if ("June/1/2024 " < this.dateholder) {
  console.log("Date 1 is less than Date 2");
} else {
  console.log("Both Dates are same");
}
    },
    async click(){
        const docRef = doc(db, "data", "maintainx");
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      this.test=docSnap.data()
     console.log("test is "+this.test)
    
      this.manupulatedata()
      
    } else {
      // docSnap.data() will be undefined in this case
      console.log("No such document!");
    }

    },




        
    manupulatedata(){
        console.log("called")
        
        var size = Object.keys(this.test).length;
        console.log("the size is "+size)
        
      this.holderarray(size)
    console.log("final array data "+this.finalholderarray)
    
    },


    holderarray( size){
       
       console.log("the size is si si "+size)
  
   for (var i = 1; i <= size; i++) {
  
    if(this.test[i][0]){
      this.finalholderarray.push({name:this.test[i][0],country:this.test[i][1],date:this.test[i][2],status:this.test[i][3],representative:this.test[i][4],balance:this.test[i][5]})
      console.log("the value of test"+this.test[i][0])
    }
 
}

this.load=true
console.log("final holder array"+this.finalholderarray)
Object.assign(this.data,this.finalholderarray.reverse())
   },


  },
    data(){
      return{
        dateholder2:"",
        dateholder:"",
        load:false,
        data:[{}],
        data2:json.value,
        testdata:[{ "name":"et-aro",
          "country":"tsfn800fcas",
          
          "date":"2018-09-13",
          "status":"2024-09-13",
         
          
          "representative":"sldkf",
          "balance":"dkjf"}],
        test:[],
        finalholderarray:[]
      }
    },
 components:{

    'parent':parent
 }


}
</script>