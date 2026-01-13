<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { useLayout } from '@/layout/composables/layout';
import { useRouter } from 'vue-router';
import { getAuth, isSignInWithEmailLink,onAuthStateChanged, signInWithEmailLink,signInWithEmailAndPassword } from "firebase/auth";
import db from './firebase.js'
import { collection,getDocs,doc,getDoc,addDoc,updateDoc, query, where, onSnapshot,setDoc} from "firebase/firestore";


const { layoutConfig, onMenuToggle } = useLayout();

const outsideClickListener = ref(null);
const topbarMenuActive = ref(false);
const display = ref(false);
const signedin=ref(false);
const calendarValue = ref(null);
const router = useRouter();
const headvalue=ref("");
const email=ref("null");
const name=ref("");
const photourl=ref("");
const emailfinal=ref("");
async function auth(){
    const auth = getAuth();
onAuthStateChanged(auth, (user) => {
  if (user) {
    
    email.value=auth.currentUser.email
    name.value=auth.currentUser.displayName
   photourl.value=auth.currentUser.photoURL
    // User is signed in, see docs for a list of available properties
    // https://firebase.google.com/docs/reference/js/auth.user
    const uid = user.uid;
  
    console.log("usser dat is "+email.value)
    emailfinal.value=email.value.split('@')[0]
    console.log("user is "+JSON.stringify(user))
    signedin.value=true
     love()
    // ...
  } else {
    headvalue.value="guest"
    // User is signed out
    // ...
       signedin.value=false
  }
});

}
async function love(){

    const displayConfirmation = ref(false);
    try{
    const washingtonRef = doc(db, "data", "users");
    const docSnap = await getDoc(washingtonRef);

if (docSnap.exists()) {
headvalue.value=docSnap.data()[emailfinal.value]
} else {
// docSnap.data() will be undefined in this case
headvalue.value="guest"
console.log("No such document!");
}

}catch(e){
   console.log(e)
}


}
onMounted(() => {
   
    bindOutsideClickListener();
    auth();
});



onBeforeUnmount(() => {
    unbindOutsideClickListener();
});

const logoUrl = computed(() => {
    return `/layout/images/${layoutConfig.darkTheme.value ? 'logo-white' : 'logo-dark'}.svg`;
});

const onTopBarMenuButton = () => {
    topbarMenuActive.value = !topbarMenuActive.value;
};
const open = () => {
    display.value = true;
};

const close = () => {
    display.value = false;
};
const openConfirmation = () => {
    displayConfirmation.value = true;
};

const closeConfirmation = () => {
    displayConfirmation.value = false;
};
const onSettingsClick = () => {
    topbarMenuActive.value = false;
    if(signedin.value==false){
        router.push('/pages/login2');
    }else{
        router.push('/documentation');
    }
   

};
const onProfile= () => {
    topbarMenuActive.value = false;
    router.push('/profile');
};
const topbarMenuClasses = computed(() => {
    return {
        'layout-topbar-menu-mobile-active': topbarMenuActive.value
    };
});

const bindOutsideClickListener = () => {
    if (!outsideClickListener.value) {
        outsideClickListener.value = (event) => {
            if (isOutsideClicked(event)) {
                topbarMenuActive.value = false;
            }
        };
        document.addEventListener('click', outsideClickListener.value);
    }
};
const unbindOutsideClickListener = () => {
    if (outsideClickListener.value) {
        document.removeEventListener('click', outsideClickListener);
        outsideClickListener.value = null;
    }
};
const isOutsideClicked = (event) => {
    if (!topbarMenuActive.value) return;

    const sidebarEl = document.querySelector('.layout-topbar-menu');
    const topbarEl = document.querySelector('.layout-topbar-menu-button');

    return !(sidebarEl.isSameNode(event.target) || sidebarEl.contains(event.target) || topbarEl.isSameNode(event.target) || topbarEl.contains(event.target));
};
</script>

<template>
    <div class="layout-topbar">
       
        <router-link to="/" class="layout-topbar-logo">
            <img src="./icon2.ico" alt="logo" />
            <span>{{headvalue}} </span>
        </router-link>
        <Dialog header="Technician Profile" v-model:visible="display" :breakpoints="{ '10px': '75vw' }" :style="{ width: '80%',height:'100%' }" :modal="true">
        
            
            <div >
                    <Image    :src="photourl" alt="Image" width="100%" height="100%"  />
                </div>

                </Dialog>
        <button  class="p-link layout-menu-button layout-topbar-button" @click="onMenuToggle()">
            <i class="pi pi-bars"></i>
        </button>
      
        <button v-if="email!='null'" class="p-link layout-topbar-menu-button layout-topbar-button" @click="onTopBarMenuButton()">
            <i class="pi pi-ellipsis-v"></i>
        </button>

        <div   class="layout-topbar-menu" :class="topbarMenuClasses">
            <div v-if="email!='null'" @click="open()" class="flex align-items-center flex-column sm:flex-row">
                    <Chip :label=name :image=photourl class="mr-2 mb-2" ></Chip>
 </div>
          
            <button v-if="email!='null'" @click="onProfile()" class="p-link layout-topbar-button">
                <i class="pi pi-user"></i>
                <span>Profile</span>
            </button>
            <button  @click="onSettingsClick()" class="p-link layout-topbar-button">
                <i class="pi pi-spin pi-cog"></i>
                <span>Settings</span>
            </button>
        </div>
    </div>
</template>

<style lang="scss" scoped>
 .profile{
   
   margin-left: 30%;
   
  }</style>
