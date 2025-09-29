<template>
    <BasketModal />
    <div class="container-xxl bg-body border rounded-4 p-4">
        <div class="row g-4">
            <!-- Корзина товаров -->
            <div class="col-lg-6 order-1">
                <div class="d-flex justify-content-between align-items-center rounded-4 p-3 bg-body-secondary">
                    <h5 class="m-0">
                        Корзина
                    </h5>
                    <p class="m-0">
                        6 товаров
                    </p>
                </div>
            </div>
            <!-- Итого заказов -->
            <div class="col-lg-6 order-lg-2 order-3">
                <div class="d-flex justify-content-between align-items-center rounded-4 p-3 bg-body-secondary">
                    <h5 class="m-0">
                        Итого за заказ
                    </h5>
                </div>
            </div>
            <!-- Список корзины -->
            <div class="col-lg-6 d-flex flex-column gap-3 order-lg-3 order-2">
                <div class="rounded-4 p-3 bg-body-secondary">
                    <div class="row g-4">
                        <div class="col-xl-3 col-4 d-flex flex-column align-items-center gap-2">
                            <div class="w-100 h-auto bg-light rounded-4 d-flex align-items-center justify-content-center" style="aspect-ratio: 1;">
                                <img src="/3d-icons/wash.png" class="w-75 h-auto" alt=""/>
                            </div>
                            <button class="btn btn-sm btn-outline-danger rounded-4">Удалить</button>
                        </div>
                        <div class="col-xl-9 col-8 d-flex flex-column gap-3">
                            <h4 class="m-0">Мойка легкового автомобиля</h4>
                            <div class="bg-light p-3 rounded-4">
                                <h6>Выбрано:</h6>
                                <ul class="mt-3 mb-0" style="font-size: 0.9rem;">
                                    <li>Комплекс</li>
                                    <li>Кузов</li>
                                </ul>
                            </div>
                            <p class="m-0">Количество: <b>2</b></p>
                            <p class="m-0">Цена: <b>7000₸</b></p>
                        </div>
                    </div>
                </div>
                <!--  -->
                <div class="rounded-4 p-3 bg-body-secondary">
                    <div class="row g-4">
                        <div class="col-xl-3 col-4 d-flex flex-column align-items-center gap-2">
                            <div class="w-100 h-auto bg-light rounded-4 d-flex align-items-center justify-content-center" style="aspect-ratio: 1;">
                                <img src="/3d-icons/service.png" class="w-75 h-auto" alt=""/>
                            </div>
                            <button class="btn btn-sm btn-outline-danger rounded-4">Удалить</button>
                        </div>
                        <div class="col-xl-9 col-8 d-flex flex-column gap-3">
                            <h4 class="m-0">Замена масла</h4>
                            <div class="bg-light p-3 rounded-4">
                                <h6>Выбрано:</h6>
                                <ul class="mt-3 mb-0" style="font-size: 0.9rem;">
                                    <li>Shell 5w-30</li>
                                </ul>
                            </div>
                            <p class="m-0">Количество: <b>1</b></p>
                            <p class="m-0">Цена: <b>7000₸</b></p>
                        </div>
                    </div>
                </div>
                <div class="rounded-4 p-3 bg-body-secondary">
                    <div class="row g-4">
                        <div class="col-xl-3 col-4 d-flex flex-column align-items-center gap-2">
                            <div class="w-100 h-auto bg-light rounded-4 d-flex align-items-center justify-content-center" style="aspect-ratio: 1;">
                                <img src="/3d-icons/food.png" class="w-75 h-auto" alt=""/>
                            </div>
                            <button class="btn btn-sm btn-outline-danger rounded-4">Удалить</button>
                        </div>
                        <div class="col-xl-9 col-8 d-flex flex-column gap-3">
                            <h4 class="m-0">Для клиентов</h4>
                            <div class="bg-light p-3 rounded-4">
                                <h6>Выбрано:</h6>
                                <ul class="mt-3 mb-0" style="font-size: 0.9rem;">
                                    <li>Red bull 250 мл.</li>
                                </ul>
                            </div>
                            <p class="m-0">Количество: <b>1</b></p>
                            <p class="m-0">Цена: <b>500₸</b></p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-lg-6 d-flex flex-column gap-3 order-lg-4 order-4">
                <div class="rounded-4 p-3 bg-body-secondary">
                    <div class="d-flex justify-content-between align-items-center gap-4">
                        <h5 class="m-0">
                            Заказано
                        </h5>
                        <div class="d-flex flex-column gap-3">
                            <p class="m-0">Выбрано товаров: <b>3</b></p>
                            <p class="m-0">Цена: <b>14500₸</b></p>
                        </div>
                    </div>
                </div>
                <div class="rounded-4 p-3 bg-body-secondary">
                    <div class="row g-4 align-items-center">
                        <div class="col-md-4">
                            <h5 class="m-0">
                                Промокод
                            </h5>
                        </div>
                        <div class="col-md-5 d-flex flex-column gap-3">
                            <input type="text" class="form-control px-3 py-2 rounded-4 bg-light" placeholder="Введите промокод" name="" id=""/>
                        </div>
                        <div class="col-md-3 ">
                            <button class="btn btn-outline-primary btn-sm rounded-4 w-100">Выполнить</button>
                        </div>
                    </div>
                </div>
                <div class="rounded-4 p-3 bg-body-secondary">
                    <div class="d-flex justify-content-between align-items-center gap-4">
                        <h5 class="m-0">
                            Итого
                        </h5>
                        <div class="d-flex flex-column gap-3">
                            <h3 class="m-0">14500₸</h3>
                        </div>
                    </div>
                </div>
                <button class="btn btn-lg rounded-4 btn-primary w-100" data-bs-toggle="modal" data-bs-target="#BasketTransactionModal">Оплатить</button>
            </div>
        </div>
    </div>
</template>

<script setup>
    import BasketModal from './BasketModal.vue'
</script>