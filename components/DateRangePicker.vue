<script setup lang="ts">
import {ref, watch} from "vue";
import {useDashboardStore} from "~/stores/useDashboardStore";

const store = useDashboardStore();

const value = ref("Диапазон");
const dates = ref();

watch(value, (val) => {
  store.period = val;
  store.fetchSales()
});
watch(dates, (val) => {
  store.dateRange = val;
  store.fetchSales()
});
</script>

<template>
  <div class="text-5xl font-bold">
    Аналитика продаж
  </div>
  <div class="flex gap-4 items-center max-sm:flex-col ">
    <SelectButton v-model="value" :options="['Сегодня','Неделя','Месяц','Диапазон']"/>
    <DatePicker class="max-sm:w-full" placeholder="Произвольный диапазон" v-model="dates" selectionMode="range" :manualInput="false"/>
  </div>
</template>
