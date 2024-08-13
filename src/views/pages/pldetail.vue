<template>
    <div class="content" >
      <div v-if="!load">
        <h1 class="center">Warning</h1>        
                    
                        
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
    
      <p class="warning">{{warning1}}  <Checkbox id="checkOption1" name="option" value="Chicago" variant="filled" v-model="checkboxValue"  />
       </p>
      
      <p class="warning">{{ warning2 }}</p>
      <p class="warning">{{ warning3 }}</p>
    <div v-if="discussion1==' '">

   
        <h1>pre task</h1>
    
    <p class="pretask">{{pretask1}}</p>
      <p class="pretask">{{ pretask2 }}</p>
      <p class="pretask">{{ pretask3 }}</p>
      <p class="pretask">{{ pretask4 }}</p>
      <p class="pretask">{{ pretask5 }}</p>
      <h1>procedure</h1>
      <p class="procedure">{{procedure1}}</p>
      <p class="procedure">{{procedure2}}</p>
      <p class="procedure">{{procedure3}}</p>
      <p class="procedure">{{procedure4}}</p>
      <p class="procedure">{{procedure5}}</p>
      <h1>tools</h1>
      <p class="tools">{{tools1}}</p>
      <p class="tools">{{tools2}}</p>
      <p class="tools">{{tools3}}</p>
      <p class="tools">{{tools4}}</p>
      <p class="tools">{{tools5}}</p>

    </div>
    <div v-else>
        <h1>discussion</h1>
       
      <p class="procedure">{{discussion1}}</p>

     
   
                <div v-if="image11 != ' ' && image11 != ''  && image11 != null " class="image">
                    <Image  class="profile" :src="image11"  alt="image" width="100" preview />
                
                  </div>
         
      

      <p class="procedure">{{discussion2}}</p>
      <div v-if="image12 != ' ' && image12 != ''  && image12 != null " class="image">
                    <Image class="profile" :src="image12"  alt="image" width="100" preview />
                
                  </div>
       <p class="procedure">{{discussion3}}</p>
       <div v-if="image13 != ' ' && image13 != ''  && image13 != null " class="image">
                    <Image class="profile" :src="image13"  alt="image" width="100" preview />
                
                  </div>     <p class="procedure">{{discussion4}}</p>
                  <div v-if="image14 != ' ' && image14 != ''  && image14 != null " class="image">
                    <Image class="profile" :src="image14"  alt="image" width="100" preview />
                
                  </div>  <p class="procedure">{{discussion5}}</p>
                  <div v-if="image15 != ' ' && image15 != ''  && image15 != null " class="image">
                    <Image class="profile" :src="image15"  alt="image" width="100" preview />
                
                  </div>
    </div>
 
    </div>
    </div>
    
        </template>
        
        <script>
        import db from './firebase.js'
        import { collection,getDocs,doc,getDoc,addDoc,updateDoc, query, where, onSnapshot,setDoc} from "firebase/firestore";
        
        
        export default {
        
        created(){
        this.passeddata=this.$route.params.id
        console.log("passed data "+this.passeddata)
       // this.aircrafttype()
       this.click()
       this.fetchimage()
        },
        
        
        methods :{
          async fetchimage(){
            const washingtonRef = doc(db, "data", "plimages");
            const docSnap = await getDoc(washingtonRef);
            let value1="value"+this.passeddata+"1" 
    if (docSnap.exists()) {
     this.image1=docSnap.data()["value"+this.passeddata+"1"]
     this.image2=docSnap.data()["value"+this.passeddata+"2"]
     this.image3=docSnap.data()["value"+this.passeddata+"3"]
     this.image4=docSnap.data()["value"+this.passeddata+"4"]
     this.image5=docSnap.data()["value"+this.passeddata+"5"]
     this.image6=docSnap.data()["value"+this.passeddata+"6"]
     this.image7=docSnap.data()["value"+this.passeddata+"7"]
     this.image8=docSnap.data()["value"+this.passeddata+"8"]
     this.image9=docSnap.data()["value"+this.passeddata+"9"]
     this.image10=docSnap.data()["value"+this.passeddata+"10"]
     this.image11=docSnap.data()["value"+this.passeddata+"11"]
     this.image12=docSnap.data()["value"+this.passeddata+"12"]
     this.image13=docSnap.data()["value"+this.passeddata+"13"]
     this.image14=docSnap.data()["value"+this.passeddata+"14"]
     this.image15=docSnap.data()["value"+this.passeddata+"15"]
    
     
    } else {
      // docSnap.data() will be undefined in this case
      console.log("No such document!");
    }

          },
          async aircrafttype(){
        try{
            const washingtonRef = doc(db, "data", "aircraft");
            const docSnap = await getDoc(washingtonRef);
    
    if (docSnap.exists()) {
      this.aircraftstatus=docSnap.data().status
      console.log("aircraft status"+this.aircraftstatus)
     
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
            const washingtonRef = doc(db, "data/pl/pldetail/", this.passeddata);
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

      
      this.discussion1=docSnap.data().discussion1
      this.discussion2=docSnap.data().discussion2
      this.discussion3=docSnap.data().discussion3
      this.discussion4=docSnap.data().discussion4
      this.discussion5=docSnap.data().discussion5
    
      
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
        checkboxValue:"",
          load:false,
          aircraftstatus:"",
          holderstatus:"",
          image1:"",
          image2:"",
          image3:"",
          image4:"",
          image5:"",
          image6:"",
          image7:"",
          image8:"",
          image9:"",
          image10:"",
          image11:"",
          image12:"",
          image13:"",
          image14:"",
          image15:"",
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
            discussion1:"",
            discussion2:"",
            discussion3:"",
            discussion4:"",
            discussion5:"",
    
            text2:"love",
            passeddata:""
        }
    }
    
        }
        
        
        
        </script>
        
        <style scoped>
    
        .warning{
    
            background-color:#f56f64;
            padding:4px;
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
    .content{
     
      font-size: 90%;
      
    }
    .image{
      width:13%
    }
    h1{
      text-align: center;
    }
    img{
      align-self: center;
    }
    
        </style>