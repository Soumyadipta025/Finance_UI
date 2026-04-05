import { motion } from 'framer-motion';
import { Wallet, TrendingUp, TrendingDown, Receipt } from 'lucide-react';
import { useAppStore } from '../store.jsx';

export function SummaryCards() {
  const { state } = useAppStore();
  const { transactions } = state;

  const totalBalance = transactions
    .reduce((acc, t) => acc + (t.type === 'income' ? t.amount : -t.amount), 0);
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);
  const transactionCount = transactions.length;

  const cards = [
    {
      title: 'Total Balance',
      value: totalBalance,
      icon: Wallet,
      gradient: 'from-lavender-500 to-purple-600',
      bgGradient: 'from-lavender-500/10 to-purple-600/10',
    },
    {
      title: 'Total Income',
      value: totalIncome,
      icon: TrendingUp,
      gradient: 'from-emerald-500 to-teal-600',
      bgGradient: 'from-emerald-500/10 to-teal-600/10',
    },
    {
      title: 'Total Expenses',
      value: totalExpenses,
      icon: TrendingDown,
      gradient: 'from-rose-500 to-pink-600',
      bgGradient: 'from-rose-500/10 to-pink-600/10',
    },
    {
      title: 'Transactions',
      value: transactionCount,
      icon: Receipt,
      gradient: 'from-amber-500 to-orange-600',
      bgGradient: 'from-amber-500/10 to-orange-600/10',
    },
  ];

  const formatValue = (value, isCount = false) => {
    if (isCount) return value.toLocaleString();
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.title}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-800 shadow-xl shadow-lavender-500/5 border border-lavender-200/50 dark:border-lavender-800/50"
          >
            {/* Background Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${card.bgGradient} opacity-50`} />
            
            {/* Decorative Circle */}
            <div className={`absolute -right-8 -top-8 w-32 h-32 rounded-full bg-gradient-to-br ${card.gradient} opacity-10 blur-2xl`} />
            
            <div className="relative p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${card.gradient} text-white`}>
                  +2.5%
                </div>
              </div>
              
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{card.title}</p>
                <p className="text-2xl font-bold text-slate-800 dark:text-white">
                  {formatValue(card.value, card.title === 'Transactions')}
                </p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
