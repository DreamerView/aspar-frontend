// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

// Data validator
// Предпочтительно: экспортируй Set из файла данных
// export const allowedCarTypes = new Set(['light','medium','suv','van','truck'])
import { allowedCarTypes } from '../data/validator'
import { AllCarSBrand } from '../data/brands'
import { carListType } from '../data/car-type'


console.log(carListType)

const routes = [
    { path: '/', name: 'home', component: () => import('../views/Home.vue') },
    {
        path: "/basket", name:"basket", component: () => import("../views/Basket.vue")
    },
    {
        path: '/auto-services/:service',
        name: 'select-car-type',
        component: () => import('../views/SelectCarType.vue'),
        props: true,
        beforeEnter: (to) => {
            const service = String(to.params.service || '').toLowerCase()
            if (!allowedCarTypes.has(service)) {
                return { name: 'not-found' } // 404
            }
        }
    },

    {
        path: '/auto-services/:service/:type',
        name: 'select-car-brand',
        component: () => import('../views/SelectCarBrand.vue'),
        props: route => ({
            service: String(route.params.service).toLowerCase(),
            type: String(route.params.type).toLowerCase()
        }),
        beforeEnter: (to) => {
            const service = String(to.params.service || '').toLowerCase()
            const type    = String(to.params.type || '').toLowerCase()

            // проверки по МАССИВАМ
            if (!allowedCarTypes.has(service)) return { name: 'not-found' }
            if (!carListType.some(x => String(x.id).toLowerCase() === type)) {
                return { name: 'not-found' }
            }
        }
    },
    { 
        path: '/auto-services/car-wash/:type/:brand', 
        name: 'car-wash', 
        component: () => import('../views/CarWashType.vue'),
        props: true,
        beforeEnter: (to) => {
            const type    = String(to.params.type || '').toLowerCase()
            const brand    = String(to.params.brand || '').toLowerCase()
            if (!carListType.some(x => String(x.id).toLowerCase() === type)) {
                return { name: 'not-found' }
            }
            if (!AllCarSBrand.some(x => String(x.id).toLowerCase() === brand)) {
                return { name: 'not-found' }
            }
        }
    },

    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFound.vue') }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior: () => ({ top: 0 })
})

export default router
