<template>
    <Header />
    <Suspense>
        <template #default>
            <router-view />
        </template>
        <template #fallback>
            <div class="loading">Загрузка страницы...</div>
        </template>
    </Suspense>
</template>

<script setup>
    import Header from './components/Header.vue';
</script>