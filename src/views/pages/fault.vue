<template>
    <div v-if="!display" class="col">
        
                            <ProgressBar :value="value"></ProgressBar>
                        </div>
                      
                        <div v-if="display">
                         
                            <Dialog header="Explanation" v-model:visible="dialogshow" :breakpoints="{ '960px': '75vw' }" :style="{ width: '60vw' }" :modal="true">
                              <h4> id = {{ dialogid }}</h4>
                                <p class="line-height-3 m-0">
                        {{ dialogdata }}
                     </p>
                    
                    <template #footer>
                        <Button severity="primary" label="Ok" @click="close()" icon="pi pi-check"  />
                    </template>
                </Dialog>
                             <div class="col-12 mb-2 lg:col-4 lg:mb-0">
        
    <h1 >{{  Object.keys(filteredBlogs).length }} result </h1>
                            <InputText v-model="search" type="text" placeholder="Search"></InputText>
                          
                            <a class="linkask" href="https://iask.ai/?mode=question&q="  target="_blank">   <Button icon="pi pi-question" rounded   class="askme " /> </a>
                        
                        </div>
                        
                        <Paginator v-model:first="first" @click="firstsecond()" :rows="10" :totalRecords="400" ></Paginator>
           
                         
                        <div  v-for="blog in filteredBlogs"  class="filteredblogs">
               <div v-if="(blog.specificid <= second && blog.specificid > first )||search!=''">
                            <div   class="card ">
                    <div class="">
                        
                        <div>
                            <div>
    
                                
                            </div>
                           
                    
                        <h6  > <span id="text"  >{{ blog.ammtitle }}</span> </h6>
                        <span id="text2" class="block text-500 font-small mb-3">{{ blog.amm }}</span>
                          
                        </div>
                       
                    </div>
                   
    
                    <Button label="Fault Discripiton" @click="show(blog.tobesigned,blog.specificid)" severity="danger" size="small" raised class="mb-2 mr-2" />                 

  <Button v-if="blog.sd !=' ' && blog.sd !='null' && blog.sd !='' && aircraftstatus=='airbus' " label="airbus "   severity="pink" @click="signsd(blog.sd)" size="small" raised class="mb-2 mr-2" />              
                    
  <Button v-else label="boeing "   severity="pink" @click="signsd(blog.sd)" size="small" raised class="mb-2 mr-2" />              
             
      

                  
                    
                 
                  
          
                  
                <br/>
                   
                </div>
               </div>
            </div>
            <div ref="bottomEl"></div>
            <Paginator v-model:first="first" @click="firstsecond()" :rows="10" :totalRecords="400" ></Paginator>
 
                        </div>
    </template>
    
    <script>
    import db from './firebase.js'
    import { collection,getDocs,doc,getDoc,addDoc,updateDoc, query, where, onSnapshot,setDoc} from "firebase/firestore";
    import Paginator from 'primevue/paginator';
    import { useToast } from 'primevue/usetoast';
    import { getAuth, isSignInWithEmailLink,onAuthStateChanged, signInWithEmailLink,signInWithEmailAndPassword } from "firebase/auth";

  
    
  
    export default {
    
    created (){
        this.checkAuthentication() 
        
       this.interval=setInterval(this.testInterval,200)
    //this.aircrafttype()
    this.click()
    },
    
    computed:{
     firstsecond:function(){
      //  this.scrolltoend()
        
        if(this.first==0){
            this.second=10
        }else{
            this.second=this.first+10
        }
       
     },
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
        this.nosearchinput=true
       
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("if is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match("") 
              
            })
       }else if(finalsearcharray[0]!="" && finalsearcharray[1]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) 
              
            })
       }
       else if(finalsearcharray[1]!="aaabbbccc" && finalsearcharray[2]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())
              
            })
       }else if(finalsearcharray[2]!="aaabbbccc" && finalsearcharray[3]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
              
            })
       }else if(finalsearcharray[3]!="aaabbbccc" && finalsearcharray[4]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())&& blog.name.match(finalsearcharray[3].toLowerCase())
              
            })
       }else if(finalsearcharray[4]!="aaabbbccc" && finalsearcharray[5]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())&& blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())
              
            })
       }
       else if(finalsearcharray[5]!="aaabbbccc" && finalsearcharray[6]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())&& blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())&& blog.name.match(finalsearcharray[5].toLowerCase())
              
            })
       }else if(finalsearcharray[6]!="aaabbbccc" && finalsearcharray[7]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
            && blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())&& blog.name.match(finalsearcharray[5].toLowerCase())&& blog.name.match(finalsearcharray[6].toLowerCase())
              
            })
       }else if(finalsearcharray[7]!="aaabbbccc" && finalsearcharray[8]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
            && blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())
            && blog.name.match(finalsearcharray[5].toLowerCase())&& blog.name.match(finalsearcharray[6].toLowerCase())
            && blog.name.match(finalsearcharray[7].toLowerCase())
              
            })
       }else if(finalsearcharray[8]!="aaabbbccc" && finalsearcharray[9]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
            && blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())
            && blog.name.match(finalsearcharray[5].toLowerCase())&& blog.name.match(finalsearcharray[6].toLowerCase())
            && blog.name.match(finalsearcharray[7].toLowerCase())&& blog.name.match(finalsearcharray[8].toLowerCase())
              
            })
       }else if(finalsearcharray[9]!="aaabbbccc" && finalsearcharray[10]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
            && blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())
            && blog.name.match(finalsearcharray[5].toLowerCase())&& blog.name.match(finalsearcharray[6].toLowerCase())
            && blog.name.match(finalsearcharray[7].toLowerCase())&& blog.name.match(finalsearcharray[8].toLowerCase())
            && blog.name.match(finalsearcharray[9].toLowerCase())
    
              
            })
       }else if(finalsearcharray[10]!="aaabbbccc" && finalsearcharray[11]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
            && blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())
            && blog.name.match(finalsearcharray[5].toLowerCase())&& blog.name.match(finalsearcharray[6].toLowerCase())
            && blog.name.match(finalsearcharray[7].toLowerCase())&& blog.name.match(finalsearcharray[8].toLowerCase())
            && blog.name.match(finalsearcharray[9].toLowerCase())&& blog.name.match(finalsearcharray[10].toLowerCase())
              
            })
       }else if(finalsearcharray[11]!="aaabbbccc" && finalsearcharray[12]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
            && blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())
            && blog.name.match(finalsearcharray[5].toLowerCase())&& blog.name.match(finalsearcharray[6].toLowerCase())
            && blog.name.match(finalsearcharray[7].toLowerCase())&& blog.name.match(finalsearcharray[8].toLowerCase())
            && blog.name.match(finalsearcharray[9].toLowerCase())&& blog.name.match(finalsearcharray[10].toLowerCase())
            && blog.name.match(finalsearcharray[11].toLowerCase())
              
            })
       }else if(finalsearcharray[12]!="aaabbbccc" && finalsearcharray[13]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
            && blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())
            && blog.name.match(finalsearcharray[5].toLowerCase())&& blog.name.match(finalsearcharray[6].toLowerCase())
            && blog.name.match(finalsearcharray[7].toLowerCase())&& blog.name.match(finalsearcharray[8].toLowerCase())
            && blog.name.match(finalsearcharray[9].toLowerCase())&& blog.name.match(finalsearcharray[10].toLowerCase())
            && blog.name.match(finalsearcharray[11].toLowerCase())&& blog.name.match(finalsearcharray[12].toLowerCase()) 
            })
       }else if(finalsearcharray[13]!="aaabbbccc" && finalsearcharray[14]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
            && blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())
            && blog.name.match(finalsearcharray[5].toLowerCase())&& blog.name.match(finalsearcharray[6].toLowerCase())
            && blog.name.match(finalsearcharray[7].toLowerCase())&& blog.name.match(finalsearcharray[8].toLowerCase())
            && blog.name.match(finalsearcharray[9].toLowerCase())&& blog.name.match(finalsearcharray[10].toLowerCase())
            && blog.name.match(finalsearcharray[11].toLowerCase())&& blog.name.match(finalsearcharray[12].toLowerCase())  
            && blog.name.match(finalsearcharray[13].toLowerCase())
        })
       }else if(finalsearcharray[14]!="aaabbbccc" && finalsearcharray[15]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
            && blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())
            && blog.name.match(finalsearcharray[5].toLowerCase())&& blog.name.match(finalsearcharray[6].toLowerCase())
            && blog.name.match(finalsearcharray[7].toLowerCase())&& blog.name.match(finalsearcharray[8].toLowerCase())
            && blog.name.match(finalsearcharray[9].toLowerCase())&& blog.name.match(finalsearcharray[10].toLowerCase())
            && blog.name.match(finalsearcharray[11].toLowerCase())&& blog.name.match(finalsearcharray[12].toLowerCase())  
            && blog.name.match(finalsearcharray[13].toLowerCase())&& blog.name.match(finalsearcharray[14].toLowerCase())
        })
       }else if(finalsearcharray[15]!="aaabbbccc" && finalsearcharray[16]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
            && blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())
            && blog.name.match(finalsearcharray[5].toLowerCase())&& blog.name.match(finalsearcharray[6].toLowerCase())
            && blog.name.match(finalsearcharray[7].toLowerCase())&& blog.name.match(finalsearcharray[8].toLowerCase())
            && blog.name.match(finalsearcharray[9].toLowerCase())&& blog.name.match(finalsearcharray[10].toLowerCase())
            && blog.name.match(finalsearcharray[11].toLowerCase())&& blog.name.match(finalsearcharray[12].toLowerCase())  
            && blog.name.match(finalsearcharray[13].toLowerCase())&& blog.name.match(finalsearcharray[14].toLowerCase())
            && blog.name.match(finalsearcharray[15].toLowerCase())
        })
       }else if(finalsearcharray[16]!="aaabbbccc" && finalsearcharray[17]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
            && blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())
            && blog.name.match(finalsearcharray[5].toLowerCase())&& blog.name.match(finalsearcharray[6].toLowerCase())
            && blog.name.match(finalsearcharray[7].toLowerCase())&& blog.name.match(finalsearcharray[8].toLowerCase())
            && blog.name.match(finalsearcharray[9].toLowerCase())&& blog.name.match(finalsearcharray[10].toLowerCase())
            && blog.name.match(finalsearcharray[11].toLowerCase())&& blog.name.match(finalsearcharray[12].toLowerCase())  
            && blog.name.match(finalsearcharray[13].toLowerCase())&& blog.name.match(finalsearcharray[14].toLowerCase())
            && blog.name.match(finalsearcharray[15].toLowerCase())&& blog.name.match(finalsearcharray[16].toLowerCase())  
            
            
            })
       }else if(finalsearcharray[17]!="aaabbbccc" && finalsearcharray[18]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
            && blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())
            && blog.name.match(finalsearcharray[5].toLowerCase())&& blog.name.match(finalsearcharray[6].toLowerCase())
            && blog.name.match(finalsearcharray[7].toLowerCase())&& blog.name.match(finalsearcharray[8].toLowerCase())
            && blog.name.match(finalsearcharray[9].toLowerCase())&& blog.name.match(finalsearcharray[10].toLowerCase())
            && blog.name.match(finalsearcharray[11].toLowerCase())&& blog.name.match(finalsearcharray[12].toLowerCase())  
            && blog.name.match(finalsearcharray[13].toLowerCase())&& blog.name.match(finalsearcharray[14].toLowerCase())
            && blog.name.match(finalsearcharray[15].toLowerCase())&& blog.name.match(finalsearcharray[16].toLowerCase())  
            && blog.name.match(finalsearcharray[17].toLowerCase())
            
            })
       }else if(finalsearcharray[18]!="aaabbbccc" && finalsearcharray[19]=="aaabbbccc"){
        this.nosearchinput=false
        return this.finalholderarray.filter((blog)=>{
            
            
            console.log("else is triggered " + finalsearcharray[0].toLowerCase())
            
            return blog.name.match(finalsearcharray[0].toLowerCase()) && blog.name.match(finalsearcharray[1].toLowerCase())&& blog.name.match(finalsearcharray[2].toLowerCase())
            && blog.name.match(finalsearcharray[3].toLowerCase())&& blog.name.match(finalsearcharray[4].toLowerCase())
            && blog.name.match(finalsearcharray[5].toLowerCase())&& blog.name.match(finalsearcharray[6].toLowerCase())
            && blog.name.match(finalsearcharray[7].toLowerCase())&& blog.name.match(finalsearcharray[8].toLowerCase())
            && blog.name.match(finalsearcharray[9].toLowerCase())&& blog.name.match(finalsearcharray[10].toLowerCase())
            && blog.name.match(finalsearcharray[11].toLowerCase())&& blog.name.match(finalsearcharray[12].toLowerCase())  
            && blog.name.match(finalsearcharray[13].toLowerCase())&& blog.name.match(finalsearcharray[14].toLowerCase())
            && blog.name.match(finalsearcharray[15].toLowerCase())&& blog.name.match(finalsearcharray[16].toLowerCase())  
            && blog.name.match(finalsearcharray[17].toLowerCase())&& blog.name.match(finalsearcharray[18].toLowerCase())
            
            })
       }
    
    
    
        
    },
    
    
    },
    methods :{ 

        
        signsd(a){
          

            navigator.clipboard.writeText(a.toUpperCase())
            if(this.aircraftstatus=='airbus')
            {  this.toast.add({ severity: 'info', summary:"now paste to airbusworld or airnav mp", detail: '', life: 3000 });
    

            }else{
                this.toast.add({ severity: 'warn', summary:"now paste to toolbox aipc", detail: '', life: 3000 });
    
            }
        },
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
        scrolltoend(){
            this.$refs.bottomEl?.scrollIntoView({ behavior: 'smooth' });
        },
        
        showSuccess(a){

            this.toast.add({ severity: 'success', summary: 'copied to clipboard', detail: '', life: 3000 });

        },
        showError(a){
            this.toast.add({ severity: 'error', summary: 'Error in exceuting ', detail: '', life: 3000 });

        },
        showWarn(a){
            this.toast.add({ severity: 'warn', summary: a, detail: '', life: 3000 });

        },
        signpl(a){

navigator.clipboard.writeText(a.toUpperCase())
this.showSuccess(a)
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
       show(data,id){
        this.dialogdata=data
        this.dialogid=id
           this.dialogshow=true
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
    close(){
           this.dialogshow=false
    },
    
    async click(){
        const docRef = doc(db, "data", "airbusfault");
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      this.test=docSnap.data()
     
 
      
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
    this.endprogress()
    },

    holderarray( size){
       
        console.log("the size is si si "+size)
     

    for (var i = 1; i < size; i++) {
   
   this.finalholderarray.push({ammtitle:this.test[i][0],name:this.test[i][1],amm:this.test[i][2],sd:this.test[i][3],specificid:this.test[i][4],tobesigned:this.test[i][5]})
    console.log("the value of test"+this.test[i][0])
}
    },
    
  
    
    },
    data(){
    
        return{
            dialogid:"",
            dialogshow:false,
            dialogdata:"",
             toast : useToast(),
            nosearchinput:true,
            first:0,
            second:10,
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
    .filteredblogs{

        margin-bottom: 10px;
    }
    .buttoncolor{

        background-color:rgb(172, 119, 192);
        border-color: rgb(172, 119, 192);
    }
   .askme{

    margin-left: 2%;
   
   }
   #text{
    color: white !important;
    
   }
   #text2{
    color: white !important;
    font-size: 95%;
   }
   .card{
    font-size: 90%;
    background-color: rgb(103, 82, 129);
    color:white !important;
    padding: 0.5%;
    padding-left: 1%;
   }
   
    </style>