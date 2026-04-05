import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  Search, Filter, X, Plus, Pencil, Trash2, Download, 
  ArrowUpRight, ArrowDownRight, ChevronUp, ChevronDown 
} from 'lucide-react';
import { useAppStore } from '../store.jsx';
import { useFilteredTransactions } from '../hooks/useFilteredTransactions';
import { getCategoryColor } from '../data';

export function TransactionsView() {
  const { state, dispatch } = useAppStore();
  const { role, searchQuery, typeFilter, categoryFilter, dateFrom, dateTo, showDeleteConfirm } = state;
  const filteredTransactions = useFilteredTransactions();
  const [showFilters, setShowFilters] = useState(false);

  const categories = [...new Set(state.transactions.map(t => t.category))];

  const handleSort = (field) => {
    const direction = state.sortField === field && state.sortDirection === 'asc' ? 'desc' : 'asc';
    dispatch({ type: 'SET_SORT', payload: { field, direction } });
  };

  const handleDelete = (id) => {
    if (showDeleteConfirm === id) {
      dispatch({ type: 'DELETE_TRANSACTION', payload: id });
      dispatch({ type: 'SHOW_DELETE_CONFIRM', payload: null });
    } else {
      dispatch({ type: 'SHOW_DELETE_CONFIRM', payload: id });
    }
  };

  const exportToCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const csvContent = [
      headers.join(','),
      ...filteredTransactions.map(t => 
        `${t.date},"${t.description}",${t.category},${t.type},${t.amount}`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const SortIcon = ({ field }) => {
    if (state.sortField !== field) return <div className="w-4 h-4 opacity-30"><ChevronUp className="w-4 h-4" /></div>;
    return state.sortDirection === 'asc' 
      ? <ChevronUp className="w-4 h-4 text-lavender-600" />
      : <ChevronDown className="w-4 h-4 text-lavender-600" />;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Transactions</h2>
          <p className="text-slate-500 dark:text-slate-400">Manage and track all your transactions</p>
        </div>
        
        {role === 'admin' && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => dispatch({ type: 'SET_EDITING', payload: {} })}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-lavender-500 to-purple-600 text-white font-medium shadow-lg shadow-lavender-500/30 hover:shadow-xl hover:shadow-lavender-500/40 transition-all"
          >
            <Plus className="w-5 h-5" />
            Add Transaction
          </motion.button>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-lg shadow-lavender-500/5 border border-lavender-200/50 dark:border-lavender-800/50">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
              placeholder="Search transactions..."
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-lavender-200 dark:border-lavender-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:ring-2 focus:ring-lavender-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all ${
              showFilters || typeFilter !== 'all' || categoryFilter !== 'all'
                ? 'bg-lavender-100 dark:bg-lavender-900/30 text-lavender-700 dark:text-lavender-300'
                : 'bg-lavender-50 dark:bg-lavender-900/20 text-slate-600 dark:text-slate-300 hover:bg-lavender-100 dark:hover:bg-lavender-800/50'
            }`}
          >
            <Filter className="w-5 h-5" />
            Filters
            {(typeFilter !== 'all' || categoryFilter !== 'all' || dateFrom || dateTo) && (
              <span className="w-2 h-2 rounded-full bg-lavender-500" />
            )}
          </button>

          {/* Export */}
          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 px-4 py-3 rounded-xl bg-lavender-50 dark:bg-lavender-900/20 text-slate-600 dark:text-slate-300 hover:bg-lavender-100 dark:hover:bg-lavender-800/50 transition-all font-medium"
          >
            <Download className="w-5 h-5" />
            Export
          </button>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mt-4 pt-4 border-t border-lavender-200 dark:border-lavender-800 grid grid-cols-1 md:grid-cols-4 gap-4"
          >
            <select
              value={typeFilter}
              onChange={(e) => dispatch({ type: 'SET_TYPE_FILTER', payload: e.target.value })}
              className="px-4 py-3 rounded-xl border border-lavender-200 dark:border-lavender-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:ring-2 focus:ring-lavender-500 transition-all"
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => dispatch({ type: 'SET_CATEGORY_FILTER', payload: e.target.value })}
              className="px-4 py-3 rounded-xl border border-lavender-200 dark:border-lavender-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:ring-2 focus:ring-lavender-500 transition-all"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <input
              type="date"
              value={dateFrom}
              onChange={(e) => dispatch({ type: 'SET_DATE_FROM', payload: e.target.value })}
              className="px-4 py-3 rounded-xl border border-lavender-200 dark:border-lavender-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:ring-2 focus:ring-lavender-500 transition-all"
            />

            <input
              type="date"
              value={dateTo}
              onChange={(e) => dispatch({ type: 'SET_DATE_TO', payload: e.target.value })}
              className="px-4 py-3 rounded-xl border border-lavender-200 dark:border-lavender-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:ring-2 focus:ring-lavender-500 transition-all"
            />

            {(searchQuery || typeFilter !== 'all' || categoryFilter !== 'all' || dateFrom || dateTo) && (
              <button
                onClick={() => {
                  dispatch({ type: 'RESET_FILTERS' });
                  setShowFilters(false);
                }}
                className="flex items-center gap-2 px-4 py-3 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-all font-medium md:col-span-4"
              >
                <X className="w-4 h-4" />
                Clear All Filters
              </button>
            )}
          </motion.div>
        )}
      </div>

      {/* Transactions Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg shadow-lavender-500/5 border border-lavender-200/50 dark:border-lavender-800/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-lavender-50/50 dark:bg-lavender-900/20">
              <tr>
                <th 
                  onClick={() => handleSort('date')}
                  className="px-6 py-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-300 cursor-pointer hover:bg-lavender-100/50 dark:hover:bg-lavender-800/30 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    Date
                    <SortIcon field="date" />
                  </div>
                </th>
                <th 
                  onClick={() => handleSort('description')}
                  className="px-6 py-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-300 cursor-pointer hover:bg-lavender-100/50 dark:hover:bg-lavender-800/30 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    Description
                    <SortIcon field="description" />
                  </div>
                </th>
                <th 
                  onClick={() => handleSort('category')}
                  className="px-6 py-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-300 cursor-pointer hover:bg-lavender-100/50 dark:hover:bg-lavender-800/30 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    Category
                    <SortIcon field="category" />
                  </div>
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-300">Type</th>
                <th 
                  onClick={() => handleSort('amount')}
                  className="px-6 py-4 text-right text-sm font-semibold text-slate-600 dark:text-slate-300 cursor-pointer hover:bg-lavender-100/50 dark:hover:bg-lavender-800/30 transition-colors"
                >
                  <div className="flex items-center justify-end gap-2">
                    Amount
                    <SortIcon field="amount" />
                  </div>
                </th>
                {role === 'admin' && (
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-600 dark:text-slate-300">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-lavender-200/50 dark:divide-lavender-800/50">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={role === 'admin' ? 6 : 5} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 rounded-full bg-lavender-100 dark:bg-lavender-900/30 flex items-center justify-center mb-4">
                        <Search className="w-8 h-8 text-lavender-400" />
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 font-medium">No transactions found</p>
                      <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">Try adjusting your filters</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((transaction, index) => (
                  <motion.tr
                    key={transaction.id}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-lavender-50/50 dark:hover:bg-lavender-900/20 transition-colors group"
                  >
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">
                      {new Date(transaction.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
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
                        <span className="font-medium text-slate-800 dark:text-white">{transaction.description}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span 
                        className="px-3 py-1 rounded-full text-sm font-medium"
                        style={{ 
                          backgroundColor: `${getCategoryColor(transaction.category)}20`,
                          color: getCategoryColor(transaction.category)
                        }}
                      >
                        {transaction.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${
                        transaction.type === 'income' 
                          ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                          : 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400'
                      }`}>
                        {transaction.type}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-right font-bold ${
                      transaction.type === 'income' 
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}>
                      {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString()}
                    </td>
                    {role === 'admin' && (
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => dispatch({ type: 'SET_EDITING', payload: transaction })}
                            className="p-2 rounded-lg bg-lavender-100 dark:bg-lavender-900/30 text-lavender-600 dark:text-lavender-400 hover:bg-lavender-200 dark:hover:bg-lavender-800/50 transition-colors"
                          >
                            <Pencil className="w-4 h-4" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleDelete(transaction.id)}
                            className={`p-2 rounded-lg transition-colors ${
                              showDeleteConfirm === transaction.id
                                ? 'bg-rose-500 text-white'
                                : 'bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 hover:bg-rose-200 dark:hover:bg-rose-800/50'
                            }`}
                          >
                            {showDeleteConfirm === transaction.id ? (
                              <span className="text-xs font-bold px-1">Sure?</span>
                            ) : (
                              <Trash2 className="w-4 h-4" />
                            )}
                          </motion.button>
                        </div>
                      </td>
                    )}
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Results count */}
      {filteredTransactions.length > 0 && (
        <p className="text-sm text-slate-500 dark:text-slate-400 text-center">
          Showing {filteredTransactions.length} of {state.transactions.length} transactions
        </p>
      )}
    </motion.div>
  );
}
