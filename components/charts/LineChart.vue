<template>
  <div class="card dark:bg-gray-800 rounded-2xl p-3">
    <Chart
        type="line"
        :data="chartData"
        :options="chartOptions"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useDashboardStore } from "~/stores/useDashboardStore";

const store = useDashboardStore();

const chartData = computed(() => {
  const grouped: Record<string, number[]> = {};
  const labels: string[] = [];

  store.sales.forEach((sale) => {
    if (!labels.includes(sale.date)) labels.push(sale.date);
    if (!grouped[sale.category]) grouped[sale.category] = [];
  });

  const datasets = Object.keys(grouped).map((category) => {
    const data = labels.map(
        (label) =>
            store.sales
                .filter((s) => s.category === category && s.date === label)
                .reduce((acc, s) => acc + s.amount, 0)
    );
    return {
      label: category,
      data,
      fill: false,
      borderColor: getRandomColor(),
      tension: 0.4,
    };
  });

  return { labels, datasets };
});

const chartOptions = {
  responsive: true,
  plugins: {
    legend: { labels: { color: "#333" } },
    tooltip: {
      enabled: true,
      callbacks: {
        label: (ctx: any) => `₽ ${ctx.raw}`,
      },
    },
  },
  scales: {
    x: { ticks: { color: "#666" } },
    y: { ticks: { color: "#666" } },
  },
};

function getRandomColor() {
  const colors = ["#6366f1", "#8b5cf6", "#3b82f6", "#14b8a6"];
  return colors[Math.floor(Math.random() * colors.length)];
}
</script>

