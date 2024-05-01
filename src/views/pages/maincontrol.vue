<template>

   <div>

{{ this.lastdata }}

    <h5>Textarea</h5>
                        <Textarea v-model="arrayhead"  placeholder="arrayhead" :autoResize="true" rows="1" cols="30" />
                       <br/> 
                <Textarea v-model="input1"  placeholder="head title" :autoResize="true" rows="1" cols="30" />
   
   <br/>
                <Textarea v-model="input2"  placeholder="discription" :autoResize="true" rows="1" cols="30" />
                <br/>
                <Textarea v-model="input3"  placeholder="amm link" :autoResize="true" rows="1" cols="30" />
                <br/>
                <Textarea v-model="input4"  placeholder="mipdlink" :autoResize="true" rows="1" cols="30" />
                <br/>
                <Textarea v-model="input5"  placeholder="sd link" :autoResize="true" rows="1" cols="30" />
   
                <br/>
                <Button @click="adddata()" label="send" raised class="mb-2 mr-2" />
                <p> {{ this.holderstatus }}</p>
                    <Toast/>
            </div>
    </template>
    
    <script>
    
    import db from './firebase.js'
    import { collection,getDocs,doc,getDoc,addDoc,updateDoc, query, where, onSnapshot,setDoc} from "firebase/firestore";



  
    
    export default {
    
   async created (){
    try{
        const washingtonRef = doc(db, "data", "majorholder");
        const docSnap = await getDoc(washingtonRef);

if (docSnap.exists()) {
  this.lastdata=docSnap.data().lastdata
} else {
  // docSnap.data() will be undefined in this case
  console.log("No such document!");
}
  
    }catch(e){
       this.holderstatus=e
    }
    

    },
    
   
    methods :{
    
    
    
        
    
    async adddata(){
        this.holderstatus="";
    try{

        const washingtonRef = doc(db, "data", "majorholder");
        
    
        // Set the "capital" field of the city 'DC'
        await updateDoc(washingtonRef, {
           [this.arrayhead]:[this.input1,this.input2,this.input3,this.input4,this.input5]
        });
        await updateDoc(washingtonRef, {
           lastdata:this.arrayhead
        });
    this.holderstatus=this.success
    this.lastdata=this.arrayhead
    }catch(e){
        
        this.holderstatus=this.error

    }
      

 
    },
    
    
    },
    data(){
    
        return{
            success:"success",
            error:"error",
            holderstatus:"",
            lastdata:0,
            input1:"",
            input2:"",
            input3:"",
            input4:"",
            input5:"",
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