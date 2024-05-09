<template>

   <div>

{{ this.lastdata }}

    <h5>Textarea</h5>
                        <Textarea v-model="arrayhead"  placeholder="arrayhead" :autoResize="true" rows="1" cols="30" />
                       <br/> 
                       <Textarea v-model="input6"  placeholder="head title" :autoResize="true" rows="1" cols="30" />
                <br/>
                <Textarea v-model="input1"  placeholder="mma title" :autoResize="true" rows="1" cols="30" />
   
   <br/>

                <Textarea v-model="input2"  placeholder="discription" :autoResize="true" rows="1" cols="30" />
                <br/>
                <Textarea v-model="input3"  placeholder="amm link" :autoResize="true" rows="1" cols="30" />
                <br/>
                <Textarea v-model="input4"  placeholder="mipdlink" :autoResize="true" rows="1" cols="30" />
                <br/>
                <Textarea v-model="input5"  placeholder="sd link" :autoResize="true" rows="1" cols="30" />
                <Textarea v-model="arrayhead"  placeholder="specificid" :autoResize="true" rows="1" cols="30" />
                <Textarea v-model="pdflink"  placeholder="pdflink" :autoResize="true" rows="1" cols="30" />
   
                <br/>
                <Button @click="adddata()" label="send" raised class="mb-2 mr-2" />
                <Button @click="getdoc()" label="getdoc" raised class="mb-2 mr-2" />
                <Button @click="clear()" label="clear" raised class="mb-2 mr-2" />
                <Button @click="createdocument()" label="createdocument" raised class="mb-2 mr-2" />
                <br/>
                <h1>warning and caution</h1>
                <Textarea v-model="warning1"  placeholder="warning 1" :autoResize="true" rows="5" cols="30" />
                <br/> <Textarea v-model="warning2"  placeholder="warning 2" :autoResize="true" rows="5" cols="30" />
                <br/> <Textarea v-model="warning3"  placeholder="warning 3" :autoResize="true" rows="5" cols="30" />
                <br/>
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
    
        clear(){

this.arrayhead="";
this.input1="";
this.input2="";
this.input3="";
this.input4="";
this.input5="";
this.input6="";
this.input7="";
this.warning1="";
this.warning2="";
this.warning3="";
this.pdflink="";




        },
    async createdocument(){
        this.holderstatus="";

        try {


   
        
    
        // Set the "capital" field of the city 'DC'
        await setDoc(doc(db, "data/mmacontents/list", this.arrayhead), {
warning1:this.warning1,
warning2:this.warning2,
warning3:this.warning3,
});
      this.holderstatus="it works "

            
        } catch (error) {
            this.holderstatus=error
        }

    },
    async getdoc(){
        this.holderstatus="";

 

try {

    const docRef = doc(db, "data", "majorholder");
const docSnap = await getDoc(docRef);

if (docSnap.exists() && parseInt(this.arrayhead)) {
  console.log("Document data: fff", docSnap.data()[parseInt(this.arrayhead)]);
  this.input1=docSnap.data()[parseInt(this.arrayhead)][0];
  this.input6=docSnap.data()[parseInt(this.arrayhead)][1];
  this.input2=docSnap.data()[parseInt(this.arrayhead)][2];
  this.input3=docSnap.data()[parseInt(this.arrayhead)][3];
  this.input4=docSnap.data()[parseInt(this.arrayhead)][4];
  this.input5=docSnap.data()[parseInt(this.arrayhead)][5];
  this.input7=docSnap.data()[parseInt(this.arrayhead)][6];
  this.pdflink=docSnap.data()[parseInt(this.arrayhead)][7];

} else {
  // docSnap.data() will be undefined in this case
  console.log("No such document!");
}

    this.holderstatus="clicked"
    
} catch (error) {
    
    this.holderstatus="error in the first"
}

// below is for each respective data of amm procedure

try {

const docRef = doc(db, "data","/mmacontents/list/", this.arrayhead);
const docSnap = await getDoc(docRef);

if (docSnap.exists() && parseInt(this.arrayhead)) {

    this.warning1=docSnap.data().warning1;
    this.warning2=docSnap.data().warning2;
    this.warning3=docSnap.data().warning3;

} else {
// docSnap.data() will be undefined in this case
console.log("No such amm document!");
}

this.holderstatus="fetched entire data"

} catch (error) {

this.holderstatus="error in the second"
}

    },
        
    
    async adddata(){
        this.holderstatus="";
    try{

        const washingtonRef = doc(db, "data", "majorholder");
        
    
        // Set the "capital" field of the city 'DC'
        await updateDoc(washingtonRef, {
           [this.arrayhead]:[this.input1,this.input6,this.input2,this.input3,this.input4,this.input5,this.arrayhead,this.pdflink]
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
            input6:"",
            pdflink:"",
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