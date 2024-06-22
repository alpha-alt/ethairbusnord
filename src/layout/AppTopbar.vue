<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { useLayout } from '@/layout/composables/layout';
import { useRouter } from 'vue-router';
import { getAuth,onAuthStateChanged, signOut } from "firebase/auth";
import db from './firebase.js'
import { collection,getDocs,doc,getDoc,addDoc,updateDoc, query, where, onSnapshot,setDoc} from "firebase/firestore";


const { layoutConfig, onMenuToggle } = useLayout();

const outsideClickListener = ref(null);
const topbarMenuActive = ref(false);
const display = ref(false);
const calendarValue = ref(null);
const router = useRouter();
const headvalue=ref("");
const email=ref("");
const emailfinal=ref("");
async function auth(){
    const auth = getAuth();
onAuthStateChanged(auth, (user) => {
  if (user) {
    email.value=auth.currentUser.email
    // User is signed in, see docs for a list of available properties
    // https://firebase.google.com/docs/reference/js/auth.user
    const uid = user.uid;
    console.log("usser dat is "+email.value)
    emailfinal.value=email.value.split('@')[0]
     love()
    // ...
  } else {
    headvalue.value="guest"
    // User is signed out
    // ...
 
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
    router.push('/documentation');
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
        <Dialog header="Calender" v-model:visible="display" :breakpoints="{ '960px': '75vw' }" :style="{ width: '30vw' }" :modal="true">
                   
            
                <Calendar :showIcon="true" :showButtonBar="true" v-model="calendarValue"></Calendar>
             
                    <template #footer>
                        <Button label="Ok" @click="close" icon="pi pi-check" class="p-button-outlined" />
                    </template>
                </Dialog>
        <button class="p-link layout-menu-button layout-topbar-button" @click="onMenuToggle()">
            <i class="pi pi-bars"></i>
        </button>
      
        <button class="p-link layout-topbar-menu-button layout-topbar-button" @click="onTopBarMenuButton()">
            <i class="pi pi-ellipsis-v"></i>
        </button>

        <div class="layout-topbar-menu" :class="topbarMenuClasses">
            <button @click="open()" class="p-link layout-topbar-button">
                <i class="pi pi-calendar"></i>
                <span>Calendar</span>
            </button>
            <button @click="onProfile()" class="p-link layout-topbar-button">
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

<style lang="scss" scoped></style>
