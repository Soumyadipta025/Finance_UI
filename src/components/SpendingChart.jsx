import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { useAppStore } from '../store.jsx';
import { getCategoryColor } from '../data';

export function SpendingChart() {
  const { state } = useAppStore();
  const { transactions } = state;

  const spendingByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const totalSpending = Object.values(spendingByCategory).reduce((a, b) => a + b, 0);

  const chartData = Object.entries(spendingByCategory).map(([category, amount]) => ({
    name: category,
    value: amount,
    percentage: ((amount / totalSpending) * 100).toFixed(1),
  }));

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl shadow-lavender-500/5 border border-lavender-200/50 dark:border-lavender-800/50"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Spending Breakdown</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">Where your money goes by category</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={120}
              paddingAngle={2}
              dataKey="value"
              label={({ name, percentage }) => `${name} (${percentage}%)`}
              labelLine={false}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getCategoryColor(entry.name)} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              }}
              formatter={(value) => `$${value.toLocaleString()}`}
            />
            <Legend
              verticalAlign="bottom"
              height={50}
              wrapperStyle={{ paddingTop: '20px' }}
              formatter={(value, entry) => {
                const data = chartData.find(d => d.name === value);
                return (
                  <span style={{ color: entry.color, fontWeight: 500 }}>
                    {value} ({data?.percentage}%)
                  </span>
                );
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
