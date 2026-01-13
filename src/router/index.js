import { createRouter, createWebHistory } from 'vue-router';
import AppLayout from '@/layout/AppLayout.vue';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            component: AppLayout,
            children: [
                {
                    path: '/',

                    
                    name: 'dashboard',
                    component: () => import('@/views/pages/NotFound.vue')
                },
                {
                    path: '/uikit/formlayout',
                    name: 'formlayout',
                    component: () => import('@/views/uikit/FormLayout.vue')
                },
                {
                    path: '/pages/maincontrol',
                    name: 'maincontrol',
                    component: () => import('@/views/pages/maincontrol.vue')
                },
                {
                    path: '/pages/system',
                    name: 'System',
                    component: () => import('@/views/pages/system.vue')
                },
                {
                    path: '/pages/fault',
                    name: 'Fault',
                    component: () => import('@/views/pages/fault.vue')
                },
                {
                    path: '/pages/mipd',
                    name: 'mipd',
                    component: () => import('@/views/pages/mipd.vue')
                },
                {
                    path: '/pages/plboeing',
                    name: 'pl boeing',
                    component: () => import('@/views/pages/plboeing.vue')
                },
                {
                    path: '/pages/equipments',
                    name: 'Equipment',
                    component: () => import('@/views/pages/equipments.vue')
                },
                {
                    path: '/pages/detailmma/:id',
                    name: 'detailmma',
                    component: () => import('@/views/pages/detailmma.vue')
                },
                
                {
                    path: '/pages/pldetail/:id',
                    name: 'pldetail',
                    component: () => import('@/views/pages/pldetail.vue')
                },
                {
                    path: '/pages/manual',
                    name: 'manual',
                    component: () => import('@/views/pages/manual.vue')
                },
                {
                    path: '/pages/pl',
                    name: 'pl',
                    component: () => import('@/views/pages/pl.vue')
                },
                {
                    path: '/pages/login2',
                    name: 'login2',
                    component: () => import('@/views/pages/login2.vue')
                },
                {
                    path: '/pages/schedule',
                    name: 'schedule',
                    component: () => import('@/views/pages/schedule.vue')
                }
                ,
                {
                    path: '/pages/consumable',
                    name: 'consumable',
                    component: () => import('@/views/pages/consumable.vue')
                },
                {
                    path: '/uikit/input',
                    name: 'input',
                    component: () => import('@/views/uikit/Input.vue')
                },
                {
                    path: '/uikit/floatlabel',
                    name: 'floatlabel',
                    component: () => import('@/views/uikit/FloatLabel.vue')
                },
                
                {
                    path: '/uikit/invalidstate',
                    name: 'invalidstate',
                    component: () => import('@/views/uikit/InvalidState.vue')
                },
                {
                    path: '/uikit/button',
                    name: 'button',
                    component: () => import('@/views/uikit/Button.vue')
                },
                {
                    path: '/uikit/table',
                    name: 'table',
                    component: () => import('@/views/uikit/Table.vue')
                },
                {
                    path: '/uikit/list',
                    name: 'list',
                    component: () => import('@/views/uikit/List.vue')
                },
                {
                    path: '/uikit/tree',
                    name: 'tree',
                    component: () => import('@/views/uikit/Tree.vue')
                },
                {
                    path: '/uikit/panel',
                    name: 'panel',
                    component: () => import('@/views/uikit/Panels.vue')
                },

                {
                    path: '/uikit/overlay',
                    name: 'overlay',
                    component: () => import('@/views/uikit/Overlay.vue')
                },
                {
                    path: '/uikit/media',
                    name: 'media',
                    component: () => import('@/views/uikit/Media.vue')
                },
                {
                    path: '/uikit/menu',
                    component: () => import('@/views/uikit/Menu.vue'),
                    children: [
                        {
                            path: '/uikit/menu',
                            component: () => import('@/views/uikit/menu/PersonalDemo.vue')
                        },
                        {
                            path: '/uikit/menu/seat',
                            component: () => import('@/views/uikit/menu/SeatDemo.vue')
                        },
                        {
                            path: '/uikit/menu/payment',
                            component: () => import('@/views/uikit/menu/PaymentDemo.vue')
                        },
                        {
                            path: '/uikit/menu/confirmation',
                            component: () => import('@/views/uikit/menu/ConfirmationDemo.vue')
                        }
                    ]
                },
                {
                    path: '/uikit/message',
                    name: 'message',
                    component: () => import('@/views/uikit/Messages.vue')
                },
                {
                    path: '/uikit/file',
                    name: 'file',
                    component: () => import('@/views/uikit/File.vue')
                },
                {
                    path: '/uikit/charts',
                    name: 'charts',
                    component: () => import('@/views/uikit/Chart.vue')
                },
                {
                    path: '/uikit/misc',
                    name: 'misc',
                    component: () => import('@/views/uikit/Misc.vue')
                },
                {
                    path: '/blocks',
                    name: 'blocks',
                    component: () => import('@/views/utilities/Blocks.vue')
                },
                {
                    path: '/utilities/icons',
                    name: 'icons',
                    component: () => import('@/views/utilities/Icons.vue')
                },
                {
                    path: '/pages/timeline',
                    name: 'timeline',
                    component: () => import('@/views/pages/Timeline.vue')
                },
                {
                    path: '/pages/empty',
                    name: 'empty',
                    component: () => import('@/views/pages/Empty.vue')
                },
                {
                    path: '/pages/crud',
                    name: 'crud',
                    component: () => import('@/views/pages/Crud.vue')
                },
                {
                    path: '/documentation',
                    name: 'documentation',
                    component: () => import('@/views/utilities/Documentation.vue')
                },
                {
                    path: '/profile',
                    name: 'profile',
                    component: () => import('@/views/utilities/myprofile.vue')
                }
                
            ]
        },
        {
            path: '/pages/landing',
            name: 'landing',
            component: () => import('@/views/pages/Landing.vue')
        },
        {
            path: '/pages/notfound',
            name: 'notfound',
            component: () => import('@/views/pages/NotFound.vue')
        },

        {
            path: '/auth/login',
            name: 'login',
            component: () => import('@/views/pages/auth/Login.vue')
        },
        {
            path: '/auth/access',
            name: 'accessDenied',
            component: () => import('@/views/pages/auth/Access.vue')
        },
        {
            path: '/auth/error',
            name: 'error',
            component: () => import('@/views/pages/auth/Error.vue')
        }
    ]
});

export default router;
