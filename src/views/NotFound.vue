<!-- src/pages/NotFound.vue -->
<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const path = computed(() => route.fullPath || route.path || '/')

const goBack = () => {
  if (window.history.state?.back) router.back()
  else router.push({ name: 'home' }) // поменяй на свой маршрут, если нужен другой
}
</script>

<template>
  <section class="container d-flex flex-column align-items-center justify-content-center text-center py-5" style="min-height:60vh">
    <div class="display-1 fw-bold">404</div>
    <div class="mt-3">
      <i class="bi bi-compass text-warning" style="font-size:3rem;"></i>
    </div>
    <h1 class="h3 mt-3">Страница не найдена</h1>
    <p class="text-secondary mt-2">
      Запрошенный путь <code class="bg-body-secondary px-2 py-1 rounded">{{ path }}</code> не существует.
    </p>

    <div class="d-flex gap-2 mt-4">
      <button class="btn btn-secondary rounded-4" @click="goBack">
        <i class="bi bi-arrow-left me-1"></i> Назад
      </button>

      <RouterLink class="btn btn-primary rounded-4" :to="{ name: 'home' }">
        <i class="bi bi-house-door me-1"></i> На главную
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
    code { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace; }
</style>
