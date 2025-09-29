<template>
    <div class="container-xxl bg-body border rounded-4 p-4">
        <h3 class="text-center mb-4">Услуги <i class="bi bi-cart4 text-secondary"></i></h3>
        <div class="row g-4">
            <div class="col-xxl-2 col-lg-3 col-md-4 col-6" v-for="service in serviceList">
                <div class="d-flex bg-body-secondary gap-3 p-3 h-100 rounded-4 flex-column justify-content-center hover-lift" @click="linkTo(`${service.href}`)" style="cursor: pointer;">
                    <img :src="service.img" class="mx-auto" style="max-width: 100px;width:100%;aspect-ratio: 1;" alt=""/>
                    <h6 class="text-center m-0">{{ service.title }}</h6>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { useRouter } from 'vue-router'
    const router = useRouter()
    const linkTo = (href) => router.push(href);
    const serviceList = [
        {
            id:"car-wash",
            img:"/3d-icons/wash.png",
            title:"Мойка",
            href:"/auto-services/car-wash"
        },
        {
            id:"oil-change",
            img:"/3d-icons/service.png",
            title:"Сервис по замене масла и жидкостей",
            href:"/auto-services/oil-change"
        },
        {
            id:"car-diagnostics",
            img:"/3d-icons/diagnostic.png",
            title:"Компьютерная диагностика",
            href:"/auto-services/car-diagnostics"
        },
        {
            id:"service_4",
            img:"/3d-icons/tire.png",
            title:"Шиномонтаж",
            href:"/auto-services/car-wash"
        },
        {
            id:"service_5",
            img:"/3d-icons/charge.png",
            title:"Аккумулятор",
            href:"/auto-services/car-wash"
        },
        {
            id:"service_6",
            img:"/3d-icons/food.png",
            title:"Для клиентов",
            href:"/auto-services/car-wash"
        }
    ]
</script>