<template>
    <div v-if="!display" class="col">
                            <ProgressBar :value="value"></ProgressBar>
                        </div>
                        <div v-if="display">
                            <Dialog header="Explanation" v-model:visible="dialogshow" :breakpoints="{ '960px': '75vw' }" :style="{ width: '60vw' }" :modal="true">
                                <h5>id = {{ dialogid }}</h5>
                <div >
                    <Image  v-if="dialogimage != ' ' && dialogimage != ''  && dialogimage != null " class="profile" :src="dialogimage" alt="Image" width="150" height="100" preview />
                </div>
                                <p class="line-height-3 m-0">
                        {{ dialogdata }}
                       
                     </p>
                    
                    <template #footer>
                        <Button severity="primary" label="Ok" @click="close()" icon="pi pi-check"  />
                    </template>
                </Dialog> 
                
                    <Message severity="error" :closable=false> NEVER USE THIS (PART NO) DIRECTLY. COPY AND PASTE IT TO THE MANUAL .TO FIND THE CORRECT </Message>
              
                
  
    <div class="col-12 mb-2 lg:col-4 lg:mb-0">
        
    <h1 >{{  Object.keys(filteredBlogs).length }} result </h1>
                            <InputText v-model="search" type="text" placeholder="Search">2</InputText>
                            
                        </div>
                        
                        <Paginator v-model:first="first" @click="firstsecond()" :rows="10" :totalRecords="400" ></Paginator>
                    <br/>
                        <div   v-for="blog in filteredBlogs" class="filteredblogs">
                            <div v-if="(blog.specificid <= second && blog.specificid > first )||search!=''">
                            <div   class="card">
                    <div >
                        
                        <div>
                            <div>
    
                                
                            </div>
                       
                           <h6> <span id="text">{{ blog.ammtitle }}</span> </h6>
                           <span id="text2">{{ blog.abbrivation }}</span>
                        
                        </div>
                        
                    </div>
                    <br/>
                     <Button v-if="blog.amm !=' ' && blog.amm !='null' && blog.amm !=''" label="More"  @click="show(blog.mipd,blog.sd,blog.specificid)" size="small"  raised class="mb-2 mr-2" color="red" /> 
           
                    
                  
                        <Button v-if="blog.sd !=' ' && blog.sd !='null' && blog.sd !='' && this.aircraftstatus=='airbus'"  label="airbus ipd" size="small"  severity="info" @click="signsd(blog.amm)"  raised class="mb-2 mr-2" /> 
                    
                        <Button v-if="blog.sd !=' ' && blog.sd !='null' && blog.sd !='' && (this.aircraftstatus=='boeing300'||this.aircraftstatus=='boeingf'||this.aircraftstatus=='boeing200')" size="small"  label="toolbox ipd"  severity="info" @click="signsd(blog.amm)"  raised class="mb-2 mr-2" /> 
                    
                  
                    
                   
    
                    <a v-if="blog.pdf != ' ' && blog.pdf !='null' && blog.pdf !='' " :href= blog.pdf target="_blank"> <Button label="pdf" severity="warning"   raised class="mb-2 mr-2" /> </a>
                  
                <br/>
                   
                </div>
                        </div>
            </div>
            <Paginator v-model:first="first" @click="firstsecond()" :rows="10" :totalRecords="400" ></Paginator>
                 
                        </div>
    </template>
    
    <script>
    import db from './firebase.js'
    import { collection,getDocs,doc,getDoc,addDoc,updateDoc, query, where, onSnapshot,setDoc} from "firebase/firestore";
    import { getAuth, isSignInWithEmailLink,onAuthStateChanged, signInWithEmailLink,signInWithEmailAndPassword } from "firebase/auth";
    import { useToast } from 'primevue/usetoast';
    
    import Message from 'primevue/message';

    export default {
    
    created (){
       this.checkAuthentication() 
        this.message= [{ severity: 'warn', detail: 'Warn Message', content: 'There are unsaved changes' }];
    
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
        this.search = this.search.replace(/[`~!@#$%^&*()_|+\-=?;:'",.<>\{\}\[\]\\\/]/, ' ')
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
        show(data,image,id){
           this.dialogdata=data
           this.dialogimage=image
           this.dialogshow=true
           this.dialogid=id
        },
        close(){
         this.dialogshow=false
        },
        signamm(a){
            navigator.clipboard.writeText(a.toUpperCase())
            if(this.aircraftstatus=='airbus')
            {  this.toast.add({ severity: 'info', summary:"now paste to airbusworld or airnav mp", detail: '', life: 3000 });
    

            }else{
                this.toast.add({ severity: 'warn', summary:"now paste to toolbox aipc", detail: '', life: 3000 });
    
            }
                
          
        },
        signmipd(a){
            navigator.clipboard.writeText(a.toUpperCase())
            if(this.aircraftstatus=='airbus')
            {  this.toast.add({ severity: 'info', summary:"now paste to airbusworld or airnav mipd", detail: '', life: 3000 });
    

            }else{
                this.toast.add({ severity: 'warn', summary:"now paste to toolbox aipc", detail: '', life: 3000 });
    
            }
        },
        signsd(a){
            navigator.clipboard.writeText(a.toUpperCase())
            if(this.aircraftstatus=='airbus')
            {  this.toast.add({ severity: 'info', summary:"now paste to airbusworld or airnav mipd", detail: '', life: 3000 });
    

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
        const docRef = doc(db, "data", "ipd-"+this.aircraftstatus);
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
            dialogid:"",
            message:[],
            dialogdata:"",
            dialogimage:"",
            dialogshow:false,
            first:0,
            second:10,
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
      .filteredblogs{
    
            margin-bottom: 10px;
        }
        .profile{
   
   margin-left: 30%;
   
  }
  .white{
    color:white;
    margin-top:2px;
  }
  
  .topwarning{
    border:1px solid red;
    border-radius: 20px;
    padding:2px;
    background-color: red;
  }
  #text2{
    color: white !important;
    font-size: 95%;
   }
   .card{
    font-size: 90%;
    background-color: rgb(189, 96, 73);
    color:white !important;
    padding: 0.5%;
    padding-left: 1%;
   }
   #text{
    color: white !important;
    
   }
   #text2{
    color: white !important;
    font-size: 95%;
   }
    </style>