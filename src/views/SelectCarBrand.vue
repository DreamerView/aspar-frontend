
<template>
    <div class="container-xxl bg-body border rounded-4 p-4">
        <div class="row mb-4 g-4">
            <div class="col-lg-8 col-md-6">
                <h3 class="m-0">Выберите брэнд <i class="bi bi-droplet text-secondary"></i></h3>
            </div>
            <div class="col-lg-4 col-md-6 d-flex justify-content-end">
                <input type="search" class="form-control bg-body-secondary rounded-4 px-4" placeholder="Поиск" style="width:100%;"/>
            </div>
        </div>
        <div class="row g-4">
            <div class="col-xxl-2 col-lg-3 col-md-4 col-6" v-for="car in AllCarSBrand">
                <div class="d-flex bg-body-secondary gap-3 p-3 h-100 rounded-4 flex-column justify-content-center hover-lift" style="cursor: pointer;" @click="linkTo(`/auto-services/${service}/${type}/${car.id}`)">
                    <h6 class="text-center m-0">{{ car.title }}</h6>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { AllCarSBrand } from '../data/brands';
    import { useRouter } from 'vue-router'
    const router = useRouter()
    const linkTo = (href) => router.push(href);
    const props = defineProps({
        service: { service: String, required: true },
        type: { type: String, required: true }
    });
    const service = props.service;
    const type = props.type;
</script>