<template>

<div class="col-12 mb-2 lg:col-4 lg:mb-0">
    
<h1>{{  Object.keys(filteredBlogs).length }} result </h1>
                        <InputText v-model="search" type="text" placeholder="Search">2</InputText>
                    </div>
                    

                    <div  @click="this.$router.push('')"  v-for="blog in filteredBlogs" class="col-12 lg:col-6 xl:col-12">
           
                        <div class="card mb-0">
                <div class="flex justify-content-between mb-3">
                    <div>
                        <span class="block text-500 font-medium mb-3">{{ blog.name }}</span>
                        <div class="text-900 font-medium text-xl">{{ blog.abbrivation }}</div>
                    </div>
                    <Button label="MORE" severity="primary"  raised class="mb-2 mr-2" />
                </div>
                <a :href= blog.amm target="_blank"> <Button label="AMM"  severity="danger"  raised class="mb-2 mr-2" /> </a>
                
                <a :href= blog.mipd target="_blank"> <Button  label="MIPD"  severity="primary"  raised class="mb-2 mr-2" /></a>
                
                <a :href= blog.sd target="_blank"><Button label="SD"  severity="info"  raised class="mb-2 mr-2" /> </a>
                
              
            <br/>
               
            </div>
        </div>
</template>

<script>
import db from './firebase.js'
import { collection,getDocs,doc,getDoc,addDoc,updateDoc, query, where, onSnapshot,setDoc} from "firebase/firestore";


export default {

created (){

this.click()
},

computed:{

filteredBlogs:function(){
   
    return this.finalholderarray.filter((blog)=>{
        
        
        return blog.name.match(this.search.toLowerCase())
    })
},


},
methods :{

async click(){
    const docRef = doc(db, "data", "majorholder");
const docSnap = await getDoc(docRef);

if (docSnap.exists()) {
  this.test=docSnap.data()
 
  console.log("success")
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
    this.finalholderarray.push({name:this.test[i][0],abbrivation:this.test[i][1],amm:this.test[i][2],mipd:this.test[i][3],sd:this.test[i][4]})
    i++;
}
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