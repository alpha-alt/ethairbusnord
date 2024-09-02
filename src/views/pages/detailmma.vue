<template>
<div  class="card">
  <div v-if="!load">
    <h1>Warning</h1>        
                
                    
                    <Skeleton width="100%" height="40px"></Skeleton>
  <br/>
  <Skeleton width="100%" height="40px"></Skeleton>
  <br/>
  <Skeleton width="100%" height="40px"></Skeleton>
  <br/>
  
  <h1> pretask</h1>
                   
                      
  <Skeleton width="100%" height="40px"></Skeleton>
  <br/>
  <Skeleton width="100%" height="40px"></Skeleton>
  <br/>
  <Skeleton width="100%" height="40px"></Skeleton>
  <br/>
  <Skeleton width="100%" height="40px"></Skeleton>
  <br/>
  <Skeleton width="100%" height="40px"></Skeleton>
  <br/>
  <h1>procedure</h1>
  <Skeleton width="100%" height="40px"></Skeleton>
  <br/>
  <Skeleton width="100%" height="40px"></Skeleton>
  <br/>
  <Skeleton width="100%" height="40px"></Skeleton>
  <br/>
  <Skeleton width="100%" height="40px"></Skeleton>
  <br/>
  <Skeleton width="100%" height="40px"></Skeleton>
  <br/>
  <h1> Tools</h1>

  <Skeleton width="100%" height="40px"></Skeleton>
  <br/>
  <Skeleton width="100%" height="40px"></Skeleton>
  <br/>
  <Skeleton width="100%" height="40px"></Skeleton>
  <br/>
  <Skeleton width="100%" height="40px"></Skeleton>
  <br/>
  <Skeleton width="100%" height="40px"></Skeleton>
  <br/>
            </div>

<div v-if="load">
  <h1>Warning</h1>
  <p v-if="warning1!='null'" class="warning">{{warning1}}</p>
  <p v-if="warning2!='null'" class="warning">{{ warning2 }}</p>
  <p v-if="warning3!='null'" class="warning">{{ warning3 }}</p>


<h1>pre task</h1>

<p class="pretask">{{pretask1}}</p>
  <p v-if="pretask2!='null'" class="pretask">{{ pretask2 }}</p>
  <p v-if="pretask3!='null'"  class="pretask">{{ pretask3 }}</p>
  <p v-if="pretask4!='null'" class="pretask">{{ pretask4 }}</p>
  <p v-if="pretask5!='null'" class="pretask">{{ pretask5 }}</p>
  <h1>procedure</h1>
  <p v-if="procedure1!='null'" class="procedure">{{procedure1}}</p>
  <p v-if="procedure2!='null'" class="procedure">{{procedure2}}</p>
  <p v-if="procedure3!='null'" class="procedure">{{procedure3}}</p>
  <p v-if="procedure4!='null'" class="procedure">{{procedure4}}</p>
  <p v-if="procedure5!='null'" class="procedure">{{procedure5}}</p>
  <h1>tools</h1>
  <p v-if="tools1 !='null'" class="tools">{{tools1}}</p>
  <p v-if="tools2 !='null'" class="tools">{{tools2}}</p>
  
  <p v-if="tools3 !='null'" class="tools">{{tools3}}</p>
  <p v-if="tools4 !='null'" class="tools">{{tools4}}</p>
  <p v-if="tools5 !='null'" class="tools">{{tools5}}</p>
</div>
</div>

    </template>
    
    <script>
    import db from './firebase.js'
    import { collection,getDocs,doc,getDoc,addDoc,updateDoc, query, where, onSnapshot,setDoc} from "firebase/firestore";
    import { getAuth, isSignInWithEmailLink,onAuthStateChanged, signInWithEmailLink,signInWithEmailAndPassword } from "firebase/auth";
    
    export default {
    
    created(){
    this.passeddata=this.$route.params.id
    console.log("passed data "+this.passeddata)

    this.checkAuthentication() 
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
      async aircrafttype(){
        console.log("aircraft type called")
    try{
        const washingtonRef = doc(db, "data","users");
        const docSnap = await getDoc(washingtonRef);

if (docSnap.exists()) {
    console.log("god the document with data " +docSnap.data()[this.emailfinal])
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
       this.text2="dung"
       console.log("dung called")
       
    try{
        const washingtonRef = doc(db, "data/mmacontents/mmacontents-"+this.aircraftstatus, this.passeddata);
        const docSnap = await getDoc(washingtonRef);

if (docSnap.exists()) {
    console.log("got the document"+docSnap.data().warning1)
  this.warning1=docSnap.data().warning1
  this.warning2=docSnap.data().warning2
  this.warning3=docSnap.data().warning3
  this.pretask1=docSnap.data().pretask1
  this.pretask2=docSnap.data().pretask2
  this.pretask3=docSnap.data().pretask3
  this.pretask4=docSnap.data().pretask4
  this.pretask5=docSnap.data().pretask5
  
  this.procedure1=docSnap.data().procedure1
  this.procedure2=docSnap.data().procedure2
  this.procedure3=docSnap.data().procedure3
  this.procedure4=docSnap.data().procedure4
  this.procedure5=docSnap.data().procedure5

  this.tools1=docSnap.data().tools1
  this.tools2=docSnap.data().tools2
  this.tools3=docSnap.data().tools3
  this.tools4=docSnap.data().tools4
  this.tools5=docSnap.data().tools5

  
} else {
  // docSnap.data() will be undefined in this case
  console.log("No such document!");
}

this.load=true
  //this.text2=docSnap.data().name
    }catch(e){
      console.log(e)
    }
    


    
    },
    
    
},
data(){
    
    return{
      load:false,
      aircraftstatus:"",
      holderstatus:"",
        warning1:"",
        warning2:"",
        warning3:"",
        pretask1:"",
        pretask2:"",
        pretask3:"",
        pretask4:"",
        pretask5:"",
        procedure1:"",
        procedure2:"",
        procedure3:"",
        procedure4:"",
        procedure5:"",
        tools1:"",
        tools2:"",
        tools3:"",
        tools4:"",
        tools5:"",

        text2:"love",
        passeddata:""
    }
}

    }
    
    
    
    </script>
    
    <style scoped>

    .warning{

        background-color:#f56f64;
        padding:13px;
        border-radius: 8px;
         color: white;
    }
    .pretask{

background-color:#33cc70;
padding:13px;
border-radius: 8px;
 color: white;
}
.procedure{

background-color:#4e9ded;
padding:13px;
border-radius: 8px;
 color: white;
}
.tools{

background-color:#ae7eed;
padding:13px;
border-radius: 8px;
 color: white;
}

    </style>