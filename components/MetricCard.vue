<template>
  <div
      class="p-4 bg-white dark:bg-gray-800 shadow rounded-lg flex flex-col items-start"
  >
    <h3 class="text-sm text-gray-500 dark:text-gray-400">
      {{ title }}
    </h3>
    <p class="text-2xl font-bold text-gray-900 dark:text-gray-100">
      {{ value }}
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps<{ title: string; value: string | number }>();
</script>
