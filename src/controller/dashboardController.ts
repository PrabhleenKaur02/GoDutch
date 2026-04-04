import { getDashboardData } from "../model/dashboardModel.js";

export const getDashboard = async (
    userId: number,
    query: any
) => {
    const { from, to } = query;

    const result = await getDashboardData(userId, from, to);

    const totalIncome = Number(result.totals.total_income || 0)
    const totalExpense = Number(result.totals.total_expense || 0)

    return {
        totalIncome,
        totalExpense,
        netBalance: totalIncome - totalExpense,
        topCategories: result.topCategories,
        monthlyBreakdown: result.monthlyBreakdown
    }
}