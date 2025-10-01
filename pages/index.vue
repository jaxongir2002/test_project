<script setup lang="ts">
import DateRangePicker from "~/components/DateRangePicker.vue";
import LineChart from "~/components/charts/LineChart.vue";
import MetricCard from "~/components/MetricCard.vue";
import { useDashboardStore } from "~/stores/useDashboardStore";

const store = useDashboardStore();
await store.fetchSales();
</script>

<template>
  <div class="p-6 space-y-6">
    <DateRangePicker />

    <div class="grid grid-cols-1 md:grid-cols-4 max-sm:grid-cols-2 gap-4">
      <MetricCard title="Общий доход" :value="store.totalRevenue + ' ₽'" />
      <MetricCard title="Количество заказов" :value="store.totalOrders" />
      <MetricCard title="Средний чек" :value="store.avgCheck.toFixed(2) + ' ₽'" />
      <MetricCard title="Уникальные пользователи" :value="store.uniqueUsers" />
    </div>

    <LineChart />
  </div>
</template>
