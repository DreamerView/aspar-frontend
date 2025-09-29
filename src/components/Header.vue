<template>
    <header class="container-xxl my-4">
        <div class="row align-items-center">
            <div class="col-2">
                <button class="btn btn-lg btn-secondary rounded-4 border" v-if="canGoBack" @click="handleBack">
                    <i class="bi bi-arrow-left"></i>
                </button>
            </div>
            <div class="col-8">
                <h3 class="text-center m-0">Онлайн касса Aspar</h3>
            </div>
            <div class="col-2 d-flex justify-content-end">
                <router-link to="/basket" class="btn btn-lg btn-secondary rounded-4 border">
                    <i class="bi bi-basket2"></i>
                </router-link>
            </div>
        </div>
    </header>
</template>
<script setup>
    import { watch,ref } from 'vue'
    import { useRoute,useRouter } from 'vue-router';
    const route = useRoute();
    const router = useRouter()

    const currentPath = ref("/");

    // Любое изменение пути/параметров/квери
    watch(() => route.fullPath, (to, from) => {
        currentPath.value = to==="/"?false:true;
        console.log('route changed:', from, '→', to)
    })

    const canGoBack = ref(false)
    const syncCanGoBack = () => {
        // есть ли записанный "back" у history (работает для переходов внутри SPA)
        canGoBack.value = !!window.history.state?.back
    }
    syncCanGoBack()
    watch(() => route.fullPath, syncCanGoBack)

    const handleBack = () => {
        if (window.history.state?.back) {
            router.back()        // как history.back(), но безопасно для Vue Router
        } else {
            router.push('/')     // fallback: домой (или укажи свой маршрут)
        }
    }
</script>