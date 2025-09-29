<template>
    <div class="modal fade" id="BasketTransactionModal" tabindex="-1" aria-labelledby="BasketTransactionModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content rounded-4 p-2 border-0">
                <div class="modal-header border-0">
                    <h1 class="modal-title fs-5" id="BasketTransactionModalLabel">Выбор оплаты</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body d-flex flex-column gap-3">
                    <button class="btn btn-lg bg-body-secondary rounded-4 w-100">
                        Наличные
                    </button>
                    <button class="btn btn-lg bg-body-secondary rounded-4 w-100">
                        Перевод на Kaspi.kz
                    </button>
                    <button class="btn btn-lg bg-body-secondary rounded-4 w-100">
                        Перевод на Halyk Bank
                    </button>
                </div>
                <div class="modal-footer border-0">
                    <button type="button" class="btn btn-danger w-100 rounded-5">Закрыть чек</button>
                </div>
            </div>
        </div>
    </div>
</template>