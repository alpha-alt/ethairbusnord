<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { getAuth, isSignInWithEmailLink,onAuthStateChanged, signInWithEmailLink,signInWithEmailAndPassword } from "firebase/auth";
import AppMenuItem from './AppMenuItem.vue';
import db from './firebase.js'
const model2=ref([
{
       
        items: [
          //  {
             //   label: 'Landing',
             //   icon: 'pi pi-fw pi-globe',
             //   to: '/landing'
           // },
          
           
           
          //  {
          //      label: 'Not Found',
          //      icon: 'pi pi-fw pi-exclamation-circle',
           //     to: '/pages/notfound'
           // },
           // {
           //     label: 'Empty',
           //     icon: 'pi pi-fw pi-circle-off',
           //     to: '/pages/empty'
           // },
            {
                label: 'Main control',
                icon: 'pi pi-fw pi-bookmark',
                to: '/pages/maincontrol'
            }
            
           
        ]
    },
])
const model = ref([
    {
        label: 'Home',
        items: [{ label: 'Dashboard', icon: 'pi pi-fw pi-home', to: '/' }]
    },
   /** {
        label: 'UI Components',
        items: [
        
            { label: 'Form Layout', icon: 'pi pi-fw pi-id-card', to: '/uikit/formlayout' },
            { label: 'Input', icon: 'pi pi-fw pi-check-square', to: '/uikit/input' },
            { label: 'Float Label', icon: 'pi pi-fw pi-bookmark', to: '/uikit/floatlabel' },
            { label: 'Invalid State', icon: 'pi pi-fw pi-exclamation-circle', to: '/uikit/invalidstate' },
            { label: 'Button', icon: 'pi pi-fw pi-mobile', to: '/uikit/button', class: 'rotated-icon' },
            { label: 'Table', icon: 'pi pi-fw pi-table', to: '/uikit/table' },
            { label: 'List', icon: 'pi pi-fw pi-list', to: '/uikit/list' },
            { label: 'Tree', icon: 'pi pi-fw pi-share-alt', to: '/uikit/tree' },
            { label: 'Panel', icon: 'pi pi-fw pi-tablet', to: '/uikit/panel' },
            { label: 'Overlay', icon: 'pi pi-fw pi-clone', to: '/uikit/overlay' },
            { label: 'Media', icon: 'pi pi-fw pi-image', to: '/uikit/media' },
            { label: 'Menu', icon: 'pi pi-fw pi-bars', to: '/uikit/menu', preventExact: true },
            { label: 'Message', icon: 'pi pi-fw pi-comment', to: '/uikit/message' },
            { label: 'File', icon: 'pi pi-fw pi-file', to: '/uikit/file' },
            { label: 'Chart', icon: 'pi pi-fw pi-chart-bar', to: '/uikit/charts' },
            { label: 'Misc', icon: 'pi pi-fw pi-circle', to: '/uikit/misc' }
        ]
    },
      {
        label: 'Prime Blocks',
        items: [
            { label: 'Free Blocks', icon: 'pi pi-fw pi-eye', to: '/blocks', badge: 'NEW' },
            { label: 'All Blocks', icon: 'pi pi-fw pi-globe', url: 'https://www.primefaces.org/primeblocks-vue', target: '_blank' }
        ]
    },
  {
        label: 'Utilities',
        items: [
            { label: 'PrimeIcons', icon: 'pi pi-fw pi-prime', to: '/utilities/icons' },
            { label: 'PrimeFlex', icon: 'pi pi-fw pi-desktop', url: 'https://www.primefaces.org/primeflex/', target: '_blank' }
        ]
    },
    */
    {
        label: 'Pages',
        icon: 'pi pi-fw pi-briefcase',
        to: '/pages',
        items: [
          //  {
             //   label: 'Landing',
             //   icon: 'pi pi-fw pi-globe',
             //   to: '/landing'
           // },
          
           
           
          //  {
          //      label: 'Not Found',
          //      icon: 'pi pi-fw pi-exclamation-circle',
           //     to: '/pages/notfound'
           // },
           // {
           //     label: 'Empty',
           //     icon: 'pi pi-fw pi-circle-off',
           //     to: '/pages/empty'
           // },
            
             {
                label: 'Manual',
                icon:'pi pi-fw pi-exclamation-circle',
                to: '/pages/manual'
            },{
                label: 'PL (airbus)',
                icon:'pi pi-fw pi-exclamation-circle',
                to: '/pages/pl'
            }
            ,{
                label: 'PL (boeing 777)',
                icon:'pi pi-fw pi-exclamation-circle',
                to: '/pages/plboeing'
            },{
                label: 'System ( advanced )',
                icon:'pi pi-fw pi-exclamation-circle',
                to: '/pages/system'
            },{
                label: 'Fault ( advanced )',
                icon:'pi pi-fw pi-exclamation-circle',
                to: '/pages/fault'
            },{
                label: 'equipments ( guide )',
                icon:'pi pi-fw pi-exclamation-circle',
                to: '/pages/equipments'
            },{
                label: 'mipd (part number)',
                icon:'pi pi-fw pi-exclamation-circle',
                to: '/pages/mipd'
            },{
                label: 'consumable',
                icon:'pi pi-fw pi-exclamation-circle',
                to: '/pages/consumable'
            },
            {
                label: 'About',
                icon: 'pi pi-fw pi-bookmark',
                to: '/pages/landing'
            },
           
        ]
    },
   /** {
        label: 'Hierarchy',
        items: [
            {
                label: 'Submenu 1',
                icon: 'pi pi-fw pi-bookmark',
                items: [
                    {
                        label: 'Submenu 1.1',
                        icon: 'pi pi-fw pi-bookmark',
                        items: [
                            { label: 'Submenu 1.1.1', icon: 'pi pi-fw pi-bookmark' },
                            { label: 'Submenu 1.1.2', icon: 'pi pi-fw pi-bookmark' },
                            { label: 'Submenu 1.1.3', icon: 'pi pi-fw pi-bookmark' }
                        ]
                    },
                    {
                        label: 'Submenu 1.2',
                        icon: 'pi pi-fw pi-bookmark',
                        items: [{ label: 'Submenu 1.2.1', icon: 'pi pi-fw pi-bookmark' }]
                    }
                ]
            },
            {
                label: 'Submenu 2',
                icon: 'pi pi-fw pi-bookmark',
                items: [
                    {
                        label: 'Submenu 2.1',
                        icon: 'pi pi-fw pi-bookmark',
                        items: [
                            { label: 'Submenu 2.1.1', icon: 'pi pi-fw pi-bookmark' },
                            { label: 'Submenu 2.1.2', icon: 'pi pi-fw pi-bookmark' }
                        ]
                    },
                    {
                        label: 'Submenu 2.2',
                        icon: 'pi pi-fw pi-bookmark',
                        items: [{ label: 'Submenu 2.2.1', icon: 'pi pi-fw pi-bookmark' }]
                    }
                ]
            }
        ]
    },*/ 
  
]);
const email=ref("null");
onMounted(() => {
   
  
   auth();
});

async function auth(){
    const auth = getAuth();
onAuthStateChanged(auth, (user) => {
  if (user) {
    
    email.value=auth.currentUser.email
    console.log(email.value)
    // ...
  } else {
 
  }
});

}
</script>

<template>
    <ul class="layout-menu">
        <template v-for="(item, i) in model" :key="item">
            
            <app-menu-item v-if="!item.separator && email!='null'" :item="item" :index="i"></app-menu-item>
            <li v-if="item.separator" class="menu-separator"></li>
        </template>
        <div v-if="email=='dawit@gmail.com'">
            <template  v-for="(item, i) in model2" :key="item">
            
            <app-menu-item v-if="!item.separator" :item="item" :index="i"></app-menu-item>
            <li v-if="item.separator" class="menu-separator"></li>
        </template>
        </div>
       
       
    </ul>
   
</template>

  


<style lang="scss" scoped></style>
