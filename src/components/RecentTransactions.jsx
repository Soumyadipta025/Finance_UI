import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, Eye } from 'lucide-react';
import { useAppStore } from '../store.jsx';
import { getCategoryColor } from '../data';

export function RecentTransactions() {
  const { state, dispatch } = useAppStore();
  const { transactions } = state;

  const recentTransactions = transactions
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl shadow-lavender-500/5 border border-lavender-200/50 dark:border-lavender-800/50"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Recent Transactions</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Your latest financial activity</p>
        </div>
        <button
          onClick={() => dispatch({ type: 'SET_VIEW', payload: 'transactions' })}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-lavender-600 dark:text-lavender-400 hover:bg-lavender-50 dark:hover:bg-lavender-900/30 transition-colors"
        >
          View All
          <Eye className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3">
        {recentTransactions.map((transaction, index) => (
          <motion.div
            key={transaction.id}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 + index * 0.1 }}
            whileHover={{ x: 4, backgroundColor: 'rgba(139, 92, 246, 0.05)' }}
            className="flex items-center justify-between p-4 rounded-xl bg-lavender-50/50 dark:bg-lavender-900/20 border border-lavender-200/50 dark:border-lavender-800/50 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${getCategoryColor(transaction.category)}20` }}
              >
                {transaction.type === 'income' ? (
                  <ArrowUpRight className="w-5 h-5" style={{ color: getCategoryColor(transaction.category) }} />
                ) : (
                  <ArrowDownRight className="w-5 h-5" style={{ color: getCategoryColor(transaction.category) }} />
                )}
              </div>
              <div>
                <p className="font-medium text-slate-800 dark:text-white">{transaction.description}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {transaction.category} • {new Date(transaction.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
              </div>
            </div>
            <span
              className={`text-lg font-bold ${
                transaction.type === 'income'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString()}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
