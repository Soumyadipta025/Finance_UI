import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, ShoppingCart, AlertCircle } from 'lucide-react';
import { useAppStore } from '../store.jsx';

export function InsightsSection() {
  const { state } = useAppStore();
  const { transactions } = state;

  const expenses = transactions.filter(t => t.type === 'expense');
  
  const spendingByCategory = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {});

  const topCategory = Object.entries(spendingByCategory).sort((a, b) => b[1] - a[1])[0];
  
  const avgExpense = expenses.length > 0 
    ? expenses.reduce((acc, t) => acc + t.amount, 0) / expenses.length 
    : 0;

  const largestExpense = expenses.reduce((max, t) => t.amount > max.amount ? t : max, { amount: 0 });

  const monthlyComparison = (() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    
    const currentMonthExpenses = expenses
      .filter(t => new Date(t.date).getMonth() === currentMonth)
      .reduce((acc, t) => acc + t.amount, 0);
    
    const lastMonthExpenses = expenses
      .filter(t => new Date(t.date).getMonth() === lastMonth)
      .reduce((acc, t) => acc + t.amount, 0);
    
    if (lastMonthExpenses === 0) return 0;
    return ((currentMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100;
  })();

  const insights = [
    {
      title: 'Top Spending Category',
      value: topCategory ? topCategory[0] : 'N/A',
      subtitle: topCategory ? `$${topCategory[1].toLocaleString()}` : 'No data',
      icon: ShoppingCart,
      color: 'from-amber-500 to-orange-600',
      trend: null,
    },
    {
      title: 'Monthly Change',
      value: `${monthlyComparison >= 0 ? '+' : ''}${monthlyComparison.toFixed(1)}%`,
      subtitle: 'vs last month',
      icon: TrendingUp,
      color: monthlyComparison >= 0 ? 'from-rose-500 to-pink-600' : 'from-emerald-500 to-teal-600',
      trend: monthlyComparison,
    },
    {
      title: 'Average Expense',
      value: `$${avgExpense.toFixed(2)}`,
      subtitle: 'per transaction',
      icon: DollarSign,
      color: 'from-lavender-500 to-purple-600',
      trend: null,
    },
    {
      title: 'Largest Expense',
      value: `$${largestExpense.amount.toLocaleString()}`,
      subtitle: largestExpense.description || 'No data',
      icon: AlertCircle,
      color: 'from-cyan-500 to-blue-600',
      trend: null,
    },
  ];

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl shadow-lavender-500/5 border border-lavender-200/50 dark:border-lavender-800/50"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Quick Insights</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">Key metrics at a glance</p>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <motion.div
              key={insight.title}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="p-4 rounded-xl bg-gradient-to-br from-lavender-50 to-purple-50 dark:from-lavender-900/20 dark:to-purple-900/20 border border-lavender-200/50 dark:border-lavender-800/50"
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${insight.color} flex items-center justify-center shadow-md`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-500 dark:text-slate-400">{insight.title}</p>
                  <p className="text-lg font-bold text-slate-800 dark:text-white truncate">{insight.value}</p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 truncate">{insight.subtitle}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
