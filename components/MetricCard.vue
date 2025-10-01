<template>
  <div class="p-4 bg-white shadow rounded-lg flex flex-col items-start">
    <h3 class="text-sm text-gray-500">{{ title }}</h3>
    <p class="text-2xl font-bold">{{ value }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{ title: string; value: string | number }>();
</script>
