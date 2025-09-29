<template>
    <div class="container-xxl bg-body border rounded-4 p-4">
        <div class="row mb-4 g-4">
            <div class="col-lg-8 col-md-6 d-flex justify-content-lg-start justify-content-between flex-wrap gap-4">
                <h3 class="m-0">Тип мойки <i class="bi bi-droplet text-secondary"></i></h3>
                <button class="btn btn-secondary rounded-4">Изменить</button>
            </div>
            <div class="col-lg-4 col-md-6 d-flex justify-content-end">
                <input type="search" class="form-control bg-body-secondary rounded-4 px-4" placeholder="Поиск" style="width:100%;"/>
            </div>
        </div>
        <div class="row g-3">
            <div class="col-xxl-2 col-lg-3 col-md-4 col-6" v-for="carwash in carWashList" :key="carwash.id">
                <div :class="isSelected(carwash.id) ? 'bg-warning' : 'bg-body-secondary'" :aria-pressed="isSelected(carwash.id)" class="d-flex gap-3 p-3 h-100 rounded-4 flex-column justify-content-center hover-lift" style="cursor: pointer;" @click="addToList(carwash.id)">
                    <h6 class="text-center m-0">{{ carwash.title }}</h6>
                </div>
            </div>
        </div>
    </div>
    <div class="container-xxl p-4">
        <div class="d-flex flex-wrap justify-content-between align-items-center" v-if="selectedParams>0">
            <h5 class="m-0">Выбрано позиции: {{ selectedParams}}</h5>
            <button class="btn btn-lg btn-dark rounded-4">Потвердить</button>
        </div>
    </div>
</template>

<script setup>
    import { reactive, watchEffect, ref } from 'vue'
    const props = defineProps({
        type: { type: String, required: true },
        brand: { brand: String, required: true }
    });

    const type = props.type;
    const brand = props.brand;

    const selectedIds = reactive(new Set());
    const selectedParams = ref(0);

    const addToList = (id) => {
        selectedIds.has(id) ? selectedIds.delete(id) : selectedIds.add(id)
    }
    const isSelected = (id) => selectedIds.has(id)

    // любой доступ к size/итерации создаёт зависимость
    watchEffect(() => {
        const changed = [...selectedIds];
        selectedParams.value = changed.length
        console.log('changed:', changed.length) // сработает при add/delete
    })
    const carWashList = [
        {
            id:"carwash_1",
            img:"/3d-icons/light-car.png",
            title:"Комплекс"
        },
        {
            id:"carwash_2",
            img:"/3d-icons/medium-car.png",
            title:"Кузов + воск"
        },
        {
            id:"carwash_3",
            img:"/3d-icons/high-car.png",
            title:"Кузов"
        },
        {
            id:"carwash_4",
            img:"/3d-icons/van.png",
            title:"Салон"
        }
    ]
</script>