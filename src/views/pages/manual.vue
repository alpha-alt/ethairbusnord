<template>
<div v-if="!display" class="col">
                        <ProgressBar :value="value"></ProgressBar>
                    </div>
                    <div v-if="display">
                       
<div class="col-12 mb-2 lg:col-4 lg:mb-0">
    
<h1 >{{  Object.keys(filteredBlogs).length }} result </h1>
                        <InputText v-model="search" type="text" placeholder="Search">2</InputText>
                    </div>
                    
                   
                     
                    <div @click="this.$router.push('')"  v-for="blog in filteredBlogs" class="col-12 lg:col-6 xl:col-12">
           
                        <div   class="card mb-0">
                <div class="flex justify-content-between mb-3">
                    
                    <div>
                        <div>

                            
                        </div>
                    <p> id ={{ blog.specificid }} </p> 
                       <h3 > <span class="block text-500 font-medium mb-3">{{ blog.ammtitle }}</span> </h3>
                        <span class="block text-500 font-medium mb-3">{{ blog.name }}</span>
                        <div class="text-900 font-medium text-xl">{{ blog.abbrivation }}</div>
                    </div>
                   
                </div>
                <a v-if="blog.amm != ' '" :href= blog.amm target="_blank"> <Button label="AMM"  severity="danger"  raised class="mb-2 mr-2" /> </a>
                
                <a v-if="blog.mipd != ' '" :href= blog.mipd target="_blank"> <Button  label="MIPD"  severity="primary"  raised class="mb-2 mr-2" /></a>
                
                <a v-if="blog.sd != ' '" :href= blog.sd target="_blank"><Button label="SD"  severity="info"  raised class="mb-2 mr-2" /> </a>
                
                
                <RouterLink v-if="blog.specificid != ' ' " :to="`/pages/detailmma/${blog.specificid}`" target="_blank">
                    <Button  label="MORE" severity="primary"  raised class="mb-2 mr-2 buttoncolor" />

                </RouterLink>

                <a v-if="blog.pdf != ' ' " :href= blog.pdf target="_blank"> <Button label="pdf" severity="warning"   raised class="mb-2 mr-2" /> </a>
              
            <br/>
               
            </div>
        </div>
                    </div>
</template>

<script>
import db from './firebase.js'
import { collection,getDocs,doc,getDoc,addDoc,updateDoc, query, where, onSnapshot,setDoc} from "firebase/firestore";
import { getAuth, isSignInWithEmailLink,onAuthStateChanged, signInWithEmailLink,signInWithEmailAndPassword } from "firebase/auth";
import { useToast } from 'primevue/usetoast';

export default {

created (){
   this.checkAuthentication() 
 

},

computed:{

filteredBlogs:function(){

    let finalsearch=[];
    let finalsearcharray=["aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc","aaabbbccc"];
    finalsearch=this.search.split(" ") 
    console.log("finalsearch is "+finalsearch)
    for( var i=0;  i<finalsearch.length; i++){

    finalsearcharray[i]=finalsearch[i]
    }
   console.log(finalsearcharray[0])
   console.log(finalsearcharray[1])
   console.log(finalsearcharray[2])
   if(finalsearcharray[0]==""){
    return this.finalholderarray.filter((blog)=>{
        
        
        console.log("if is triggered " + finalsearcharray[0].toLowerCase())
        
        return blog.name.match("") 
          
        })
   }else if(finalsearcharray[0]!="" && finalsearcharray[1]=="aaabbbccc"){
    return this.finalholderarray.filter((blog)=>{
        
        
        console.log("else is triggered " + finalsearcharray[0].toLowerCase())
        
        return blog.name.match(finalsearcharray[0].toLowerCase()) 
          
        })
   }
   else if(finalsearcharray[1]!="aaabbbccc" && finalsearcharray[2]=="aaabbbccc"){
    return this.finalholderarray.filter((blog)=>{
        
        
        console.log("else is triggered " + finalsearcharray[0].toLowerCase())
        
        return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())
          
        })
   }else if(finalsearcharray[2]!="aaabbbccc" && finalsearcharray[3]=="aaabbbccc"){
    return this.finalholderarray.filter((blog)=>{
        
        
        console.log("else is triggered " + finalsearcharray[0].toLowerCase())
        
        return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
          
        })
   }else if(finalsearcharray[3]!="aaabbbccc" && finalsearcharray[4]=="aaabbbccc"){
    return this.finalholderarray.filter((blog)=>{
        
        
        console.log("else is triggered " + finalsearcharray[0].toLowerCase())
        
        return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())&& blog.name.match(finalsearcharray[3].toLowerCase())
          
        })
   }else if(finalsearcharray[4]!="aaabbbccc" && finalsearcharray[5]=="aaabbbccc"){
    return this.finalholderarray.filter((blog)=>{
        
        
        console.log("else is triggered " + finalsearcharray[0].toLowerCase())
        
        return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())&& blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())
          
        })
   }
   else if(finalsearcharray[5]!="aaabbbccc" && finalsearcharray[6]=="aaabbbccc"){
    return this.finalholderarray.filter((blog)=>{
        
        
        console.log("else is triggered " + finalsearcharray[0].toLowerCase())
        
        return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())&& blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())&& blog.name.match(finalsearcharray[5].toLowerCase())
          
        })
   }else if(finalsearcharray[6]!="aaabbbccc" && finalsearcharray[7]=="aaabbbccc"){
    return this.finalholderarray.filter((blog)=>{
        
        
        console.log("else is triggered " + finalsearcharray[0].toLowerCase())
        
        return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
        && blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())&& blog.name.match(finalsearcharray[5].toLowerCase())&& blog.name.match(finalsearcharray[6].toLowerCase())
          
        })
   }else if(finalsearcharray[7]!="aaabbbccc" && finalsearcharray[8]=="aaabbbccc"){
    return this.finalholderarray.filter((blog)=>{
        
        
        console.log("else is triggered " + finalsearcharray[0].toLowerCase())
        
        return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
        && blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())
        && blog.name.match(finalsearcharray[5].toLowerCase())&& blog.name.match(finalsearcharray[6].toLowerCase())
        && blog.name.match(finalsearcharray[7].toLowerCase())
          
        })
   }else if(finalsearcharray[8]!="aaabbbccc" && finalsearcharray[9]=="aaabbbccc"){
    return this.finalholderarray.filter((blog)=>{
        
        
        console.log("else is triggered " + finalsearcharray[0].toLowerCase())
        
        return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
        && blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())
        && blog.name.match(finalsearcharray[5].toLowerCase())&& blog.name.match(finalsearcharray[6].toLowerCase())
        && blog.name.match(finalsearcharray[7].toLowerCase())&& blog.name.match(finalsearcharray[8].toLowerCase())
          
        })
   }else if(finalsearcharray[9]!="aaabbbccc" && finalsearcharray[10]=="aaabbbccc"){
    return this.finalholderarray.filter((blog)=>{
        
        
        console.log("else is triggered " + finalsearcharray[0].toLowerCase())
        
        return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
        && blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())
        && blog.name.match(finalsearcharray[5].toLowerCase())&& blog.name.match(finalsearcharray[6].toLowerCase())
        && blog.name.match(finalsearcharray[7].toLowerCase())&& blog.name.match(finalsearcharray[8].toLowerCase())
        && blog.name.match(finalsearcharray[9].toLowerCase())

          
        })
   }else if(finalsearcharray[10]!="aaabbbccc" && finalsearcharray[11]=="aaabbbccc"){
    return this.finalholderarray.filter((blog)=>{
        
        
        console.log("else is triggered " + finalsearcharray[0].toLowerCase())
        
        return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
        && blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())
        && blog.name.match(finalsearcharray[5].toLowerCase())&& blog.name.match(finalsearcharray[6].toLowerCase())
        && blog.name.match(finalsearcharray[7].toLowerCase())&& blog.name.match(finalsearcharray[8].toLowerCase())
        && blog.name.match(finalsearcharray[9].toLowerCase())&& blog.name.match(finalsearcharray[10].toLowerCase())
          
        })
   }



    
},


},
methods :{


    checkAuthentication(){
            const auth = getAuth();
onAuthStateChanged(auth, (user) => {
  if (user) {
    this.email=auth.currentUser.email
   
    
    // User is signed in, see docs for a list of available properties
    // https://firebase.google.com/docs/reference/js/auth.user
    const uid = user.uid;
    console.log("usser dat is "+this.email.split('@')[0]
    )
    this.emailfinal=this.email.split('@')[0]
    this.isLoggedIn=true
    this.interval=setInterval(this.testInterval,200)
this.aircrafttype()
    // ...
  } else {
    // User is signed out
    // ...
    this.isLoggedIn=false
    this.$router.replace('/pages/login2')
    this.showError()
  }
});

        },
        showError(){
          
            this.toast.add({ severity: 'error', summary: 'You must log in to get access ', detail: '', life: 3000 });

        },
    endprogress(){

clearInterval(this.interval)
this.interval=null
this.display=true
console.log("interval cleared")
    },
   testInterval(){
    console.log("test intreval called"+ this.value)
    let newValue = this.value + Math.floor(Math.random() * 10) + 1;
        if (newValue >= 100) {
            newValue = 100;
            this.endprogress()
        }
        this.value = newValue;
   },
    async aircrafttype(){
        console.log("aircraft type called")
    try{
        const washingtonRef = doc(db, "data","users");
        const docSnap = await getDoc(washingtonRef);

if (docSnap.exists()) {
    console.log("god the document with data " +docSnap.data()[this.email])
  this.aircraftstatus=docSnap.data()[this.emailfinal]
  this.click()
} else {
  // docSnap.data() will be undefined in this case
  console.log("No such document!");
}
  
    }catch(e){
       this.holderstatus=e
    }
},

async click(){
    const docRef = doc(db, "data", "majorholder-"+this.aircraftstatus);
const docSnap = await getDoc(docRef);

if (docSnap.exists()) {
  this.test=docSnap.data()
 
  console.log("success" +this.test)
  this.manupulatedata()
} else {
  // docSnap.data() will be undefined in this case
  console.log("No such document!");
}
},

manupulatedata(){
    console.log("called")
    var size = Object.keys(this.test).length;
    console.log(size)
    var i=1;
    while ( i <= size) {
        console.log("called again")
    console.log(this.test[i][4]);
    this.finalholderarray.push({name:this.test[i][0],ammtitle:this.test[i][1],abbrivation:this.test[i][2],amm:this.test[i][3],mipd:this.test[i][4],sd:this.test[i][5],specificid:this.test[i][6],pdf:this.test[i][7]})
    i++;
}
this.endprogress()
},

async adddata(){

    const washingtonRef = doc(db, "data", "majorholder");

// Set the "capital" field of the city 'DC'
await updateDoc(washingtonRef, {
    objectdata: {
        a: 5,
        b: "love"
        
    }
});
},
fruits_return(){

    
}

},
data(){

    return{
        email:"",
        emailfinal:"",
        toast:useToast(),
        isLoggedIn:false,
        display:false,
        interval:null,
        value:0,
        aircraftstatus:"",
        do:"/pages/detailmma/"+ 3,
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

<style scoped>
.example {
 
 border:1px solid black;
 background-color: white;
 font-size: 72%;
 padding: 2%;
}
#example{

 
 background-color: white;
 font-size: 92%;
 padding-left: 2%;
 padding-right: 2%;
 padding-top:1%;
 padding-bottom:1%;
 border-radius: 5px;
 width:95%;
 margin-left: 2%;
 border: 1.7px solid #e2e8f0;
}
#button{
    size: 1%;
    float:right;
}
button{
 
    size: 2%;

}
.clear{
    clear:both;
}
.buttoncolor{
    background-color: rgb(172, 119, 192);
    border-color: rgb(172, 119, 192);
}
.buttoncolor2{
 
}
</style>