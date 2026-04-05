import { useState } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useAppStore } from '../store.jsx';

export function BalanceChart() {
  const { state } = useAppStore();
  const { transactions } = state;
  const [isStatsHovered, setIsStatsHovered] = useState(false);

  const chartData = transactions
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .reduce((acc, t) => {
      const prevBalance = acc.length > 0 ? acc[acc.length - 1].balance : 0;
      const balance = t.type === 'income' ? prevBalance + t.amount : prevBalance - t.amount;
      acc.push({
        date: new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        income: t.type === 'income' ? t.amount : 0,
        expense: t.type === 'expense' ? t.amount : 0,
        balance,
      });
      return acc;
    }, []);

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl shadow-lavender-500/5 border border-lavender-200/50 dark:border-lavender-800/50"
    >
      <motion.div
        className="mb-6"
        animate={{ x: isStatsHovered ? 4 : 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Statistics</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">Track your financial growth over time</p>
      </motion.div>
      
      <motion.div
        className="h-80"
        onHoverStart={() => setIsStatsHovered(true)}
        onHoverEnd={() => setIsStatsHovered(false)}
        animate={{
          y: isStatsHovered ? -5 : 0,
          scale: isStatsHovered ? 1.01 : 1,
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
            <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value.toLocaleString()}`} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              }}
              formatter={(value, name) => {
                const colors = { income: '#10b981', expense: '#f43f5e', balance: '#8b5cf6' };
                return [
                  <span style={{ color: colors[name], fontWeight: 600 }}>
                    ${value.toLocaleString()}
                  </span>,
                  <span style={{ color: '#64748b', textTransform: 'capitalize' }}>{name}</span>
                ];
              }}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            <Area
              type="monotone"
              dataKey="income"
              stroke="#10b981"
              strokeWidth={isStatsHovered ? 3 : 2}
              fillOpacity={1}
              fill="url(#colorIncome)"
              name="Income"
            />
            <Area
              type="monotone"
              dataKey="expense"
              stroke="#f43f5e"
              strokeWidth={isStatsHovered ? 3 : 2}
              fillOpacity={1}
              fill="url(#colorExpense)"
              name="Expense"
            />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#8b5cf6"
              strokeWidth={isStatsHovered ? 4 : 3}
              fillOpacity={1}
              fill="url(#colorBalance)"
              name="Balance"
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
}
