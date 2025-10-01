// stores/dashboard.ts
import { defineStore } from "pinia"
import type { Sale } from "~/types/sales"
import dayjs from "dayjs"

export const useDashboardStore = defineStore("dashboard", {
    state: () => ({
        sales: [] as Sale[],
        loading: false,
        period: "Диапазон" as "Сегодня" | "Неделя" | "Месяц" | "Диапазон",
        dateRange: [] as string[], // [from, to]
    }),
    getters: {
        filteredSales: (state) => {
            if (!state.sales.length) return []

            let from: string
            let to: string = dayjs().format("YYYY-MM-DD")

            switch (state.period) {
                case "Сегодня":
                    from = to
                    break
                case "Неделя":
                    from = dayjs().subtract(6, "day").format("YYYY-MM-DD")
                    break
                case "Месяц":
                    from = dayjs().subtract(1, "month").format("YYYY-MM-DD")
                    break
                case "Диапазон":
                    if (state.dateRange.length === 2) {
                        from = state.dateRange[0]
                        to = state.dateRange[1]
                    } else {
                        return state.sales
                    }
                    break
                default:
                    return state.sales
            }

            return state.sales.filter(
                (s) => s.date >= from && s.date <= to
            )
        },

        totalRevenue: (state): number =>
            state.filteredSales.reduce((acc, s) => acc + s.amount, 0),

        totalOrders: (state): number => state.filteredSales.length,

        avgCheck: (state): number =>
            state.filteredSales.length
                ? state.filteredSales.reduce((acc, s) => acc + s.amount, 0) /
                state.filteredSales.length
                : 0,

        uniqueUsers: () => Math.floor(Math.random() * 100 + 20),
    },
    actions: {
        async fetchSales() {
            this.loading = true
            try {
                const data = await $fetch("/api/sales")

                if (this.period === "Сегодня") {
                    const today = new Date().toISOString().slice(0, 10)
                    this.sales = data.filter(s => s.date === today)
                } else if (this.period === "Неделя") {
                    const from = new Date()
                    from.setDate(from.getDate() - 6)
                    this.sales = data.filter(s => s.date >= from.toISOString().slice(0, 10))
                } else {
                    this.sales = data
                }
            } catch (err) {
                console.error("Ошибка при загрузке sales:", err)
            } finally {
                this.loading = false
            }
        }
    },
})

