<template>
    <div v-if="!display" class="col">
        
                            <ProgressBar :value="value"></ProgressBar>
                        </div>
                      
                        <div v-if="display">
                            <Dialog overlay-color="black" header="Explanation" v-model:visible="dialogshow" :breakpoints="{ '960px': '75vw' }" :style="{ width: '60vw' }" :modal="true">
                                <h5>id = {{ dialogid }}</h5>
                <div >
                    <Image  v-if="dialogimage != ' ' && dialogimage != ''  && dialogimage != null " class="profile" :src="dialogimage" alt="Image" width="250" preview />
                </div>
                                <p class="line-height-3 m-0">
                        {{ dialogdata }}
                       
                     </p>
                    
                    <template #footer>
                        <Button severity="primary" label="Ok" @click="close()" icon="pi pi-check"  />
                    </template>
                </Dialog>
                <Message severity="error" :closable=false>ALWAYS DOUBLE CHECK WITH THE MANUAL AND  MAINTENIX  </Message>
              
                
                             <div class="col-12 mb-2 lg:col-4 lg:mb-0">
               
    <h1 >{{  Object.keys(filteredBlogs).length }} result </h1>
                            <InputText v-model="search" type="text" placeholder="Search"></InputText>
                          
                            <a class="linkask" href="https://iask.ai/?mode=question&q="  target="_blank">   <Button icon="pi pi-question" rounded   class="askme " /> </a>
                        
                        </div>
                        
                        <Paginator v-model:first="first" @click="firstsecond()" :rows="10" :totalRecords="400" ></Paginator>
           
                         <br/>
                        <div  v-for="blog in filteredBlogs"  class="filteredblogs">
               <div v-if="(blog.specificid <= second && blog.specificid > first )||search!=''">
                            <div   class="card" >
                    <div class="">
                        
                
                          
                      
                       
                            <h6  > <span id="text"  >{{ blog.ammtitle }}</span> </h6>
                            <span id="text2" class="block text-100 font-small mb-3">{{ blog.amm }}</span>
                          
                       
                       
                    </div>
                   
    
 <Button @click="show(blog.tobesigned,blog.sd,blog.specificid)" label="more info" class="button"  severity="violet"  raised size="small" /> 
                    
                    
                 
      

                  
                    
                 
              
                   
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

  
    export default {
    
    created (){
    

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
        show(data,image,id){
           this.dialogdata=data
           this.dialogimage=image
           this.dialogid=id
           this.dialogshow=true
        },
        close(){
         this.dialogshow=false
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
        async aircrafttype(){
        try{
            const washingtonRef = doc(db, "data", "aircraft");
            const docSnap = await getDoc(washingtonRef);
    
    if (docSnap.exists()) {
      this.aircraftstatus=docSnap.data().status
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
        const docRef = doc(db, "data", "consumables");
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
     

    for (var i = 1; i <size; i++) {
   
   this.finalholderarray.push({ammtitle:this.test[i][0],name:this.test[i][1],amm:this.test[i][2],sd:this.test[i][3],specificid:this.test[i][4],tobesigned:this.test[i][5]})
    console.log("the value of test"+this.test[i][0])
}
    },
    
  
    
    },
    data(){
    
        return{
            dialogid:"",
            dialogimage:"",
            dialogdata:"",
            dialogshow:false,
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
        
        margin-bottom: 3px;
    }
    .buttoncolor{

        background-color:rgb(172, 119, 192);
        border-color: rgb(172, 119, 192);
    }
   .askme{

    margin-left: 2%;
   
   }
   .profile{
   
    margin-left: 30%;
   }
   .card{
    font-size: 90%;
    background-color: rgb(153, 83, 83);
    color:white !important;
    padding: 2%;
   }
   #text{
    color: white !important;
    
   }
   #text2{
    color: white !important;
    font-size: 95%;
   }
   .red{
    color:red;
   }
   .id{
    border: 1px solid red;
   
   }
   
    </style>