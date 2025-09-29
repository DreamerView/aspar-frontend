
<template>
    <div class="container-xxl bg-body border rounded-4 p-4">
        <div class="row mb-4 g-4">
            <div class="col-lg-8 col-md-6 d-flex justify-content-lg-start justify-content-between flex-wrap gap-4">
                <h3 class="text-center mb-4">Выберите тип машины <i class="bi bi-droplet text-secondary"></i></h3>
                <button class="btn btn-secondary rounded-4">Изменить</button>
            </div>
            <div class="col-lg-4 col-md-6 d-flex justify-content-end">
                <input type="search" class="form-control bg-body-secondary rounded-4 px-4" placeholder="Поиск" style="width:100%;"/>
            </div>
        </div>
        <div class="row g-4">
            <div class="col-xxl-2 col-lg-3 col-md-4 col-6" v-for="car in carListType">
                <div class="d-flex bg-body-secondary gap-3 p-3 h-100 rounded-4 flex-column justify-content-center hover-lift" style="cursor: pointer;">
                    <img :src="car.img" class="mx-auto" style="max-width: 100px;width:100%;aspect-ratio: 1;" alt=""/>
                    <h6 class="text-center m-0">{{ car.title }}</h6>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { carListType } from '../data/car-type';
</script>