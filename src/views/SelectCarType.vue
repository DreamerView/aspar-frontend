
<template>
    <div class="container-xxl bg-body border rounded-4 p-4">
        <div class="row mb-4 g-4">
            <div class="col-lg-8 d-flex justify-content-lg-start justify-content-between align-items-center flex-wrap gap-4">
                <h3 class="m-0">Выберите тип машины <i class="bi bi-droplet text-secondary"></i></h3>
                <button class="btn btn-secondary rounded-4">Изменить</button>
            </div>
            <div class="col-lg-4 d-flex justify-content-end">
                <input type="search" class="form-control bg-body-secondary rounded-4 px-4" placeholder="Поиск" style="width:100%;"/>
            </div>
        </div>
        <div class="row g-4">
            <div class="col-xxl-2 col-lg-3 col-md-4 col-6" v-for="car in carListType">
                <div class="d-flex bg-body-secondary gap-3 p-3 h-100 rounded-4 flex-column justify-content-center hover-lift" @click="linkTo(`/auto-services/${service}/${car.id}`)" style="cursor: pointer;">
                    <img :src="car.img" class="mx-auto" style="max-width: 120px;width:100%;aspect-ratio: 3/2;" alt=""/>
                    <h6 class="text-center m-0">{{ car.title }}</h6>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { useRouter } from 'vue-router'
    import { carListType } from '../data/car-type';
    const router = useRouter()
    const linkTo = (href) => router.push(href);
    const props = defineProps({
        service: { service: String, required: true }
    });
    const service = props.service;
</script>