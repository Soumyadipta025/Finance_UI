import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  CreditCard,
  Wallet,
  PieChart,
  BarChart3,
  Activity,
  Bell,
  Search,
  Filter,
  Download,
  Plus,
  Edit2,
  Trash2,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  Menu,
  Sun,
  Moon,
  User,
  Settings,
  LogOut,
  Home,
  FileText,
  ArrowUpRight,
  ArrowDownRight,
  Copy,
  Send,
  MessageCircle,
  HelpCircle,
  MoreVertical
} from 'lucide-react';

// Mock Data
const mockData = {
  user: {
    name: "Alexandra Chen",
    email: "alexandra.chen@email.com",
    avatar: "AC"
  },
  accounts: [
    { id: 1, name: "Personal Account", number: "6549 7329 9821 2472", balance: 83172.64 },
    { id: 2, name: "Business Account", number: "8821 4456 7732 1098", balance: 156420.89 },
    { id: 3, name: "Savings Account", number: "3342 8891 2234 5567", balance: 45890.32 }
  ],
  monthlyData: {
    income: 16281.48,
    incomeChange: 9.8,
    expenses: 6638.72,
    expensesChange: -8.6,
    dailyExpenses: 682.20,
    weeklyExpenses: 2183.26,
    monthlyExpenses: 6638.72
  },
  transactions: [
    { id: 1, date: "2025-01-15", description: "Apple Store Purchase", category: "Shopping", type: "expense", amount: 1299.00, status: "completed" },
    { id: 2, date: "2025-01-14", description: "Freelance Payment - Tech Corp", category: "Income", type: "income", amount: 4500.00, status: "completed" },
    { id: 3, date: "2025-01-13", description: "Whole Foods Market", category: "Food & Dining", type: "expense", amount: 156.78, status: "completed" },
    { id: 4, date: "2025-01-12", description: "Netflix Subscription", category: "Entertainment", type: "expense", amount: 15.99, status: "completed" },
    { id: 5, date: "2025-01-11", description: "Shell Gas Station", category: "Transportation", type: "expense", amount: 67.50, status: "completed" },
    { id: 6, date: "2025-01-10", description: "Monthly Salary", category: "Income", type: "income", amount: 8500.00, status: "completed" },
    { id: 7, date: "2025-01-09", description: "Amazon Prime", category: "Shopping", type: "expense", amount: 139.00, status: "completed" },
    { id: 8, date: "2025-01-08", description: "Electric Bill", category: "Utilities", type: "expense", amount: 189.45, status: "completed" },
    { id: 9, date: "2025-01-07", description: "Starbucks Coffee", category: "Food & Dining", type: "expense", amount: 12.50, status: "completed" },
    { id: 10, date: "2025-01-06", description: "Consulting Project", category: "Income", type: "income", amount: 2200.00, status: "completed" },
    { id: 11, date: "2025-01-05", description: "Gym Membership", category: "Health & Fitness", type: "expense", amount: 79.99, status: "completed" },
    { id: 12, date: "2025-01-04", description: "Spotify Premium", category: "Entertainment", type: "expense", amount: 9.99, status: "completed" },
    { id: 13, date: "2025-01-03", description: "Target Store", category: "Shopping", type: "expense", amount: 234.56, status: "completed" },
    { id: 14, date: "2025-01-02", description: "Internet Bill", category: "Utilities", type: "expense", amount: 89.99, status: "completed" },
    { id: 15, date: "2025-01-01", description: "New Year Bonus", category: "Income", type: "income", amount: 1500.00, status: "completed" }
  ],
  categoryBreakdown: [
    { category: "Shopping", amount: 1672.56, percentage: 25, color: "#8B5CF6" },
    { category: "Food & Dining", amount: 1334.78, percentage: 20, color: "#A78BFA" },
    { category: "Entertainment", amount: 999.89, percentage: 15, color: "#C4B5FD" },
    { category: "Transportation", amount: 867.50, percentage: 13, color: "#DDD6FE" },
    { category: "Utilities", amount: 668.44, percentage: 10, color: "#EDE9FE" },
    { category: "Health & Fitness", amount: 534.99, percentage: 8, color: "#F3E8FF" },
    { category: "Others", amount: 560.56, percentage: 9, color: "#FAF5FF" }
  ],
  balanceHistory: [
    { month: "Jan", income: 12500, expenses: 5200, balance: 45000 },
    { month: "Feb", income: 13200, expenses: 5800, balance: 52400 },
    { month: "Mar", income: 11800, expenses: 6100, balance: 58100 },
    { month: "Apr", income: 14500, expenses: 5500, balance: 67100 },
    { month: "May", income: 13900, expenses: 6200, balance: 74800 },
    { month: "Jun", income: 15200, expenses: 5900, balance: 84100 },
    { month: "Jul", income: 16281, expenses: 6638, balance: 93743 },
    { month: "Aug", income: 14800, expenses: 6100, balance: 102443 },
    { month: "Sep", income: 15600, expenses: 5800, balance: 112243 },
    { month: "Oct", income: 16100, expenses: 6400, balance: 121943 },
    { month: "Nov", income: 15800, expenses: 6200, balance: 131543 },
    { month: "Dec", income: 17200, expenses: 5900, balance: 142843 }
  ],
  insights: [
    { title: "Highest Spending", value: "Shopping", change: "+12%", icon: "shopping" },
    { title: "Monthly Trend", value: "+15.3%", change: "vs last month", icon: "trend" },
    { title: "Avg. Transaction", value: "$287.45", change: "per transaction", icon: "average" },
    { title: "Savings Rate", value: "58.2%", change: "of income saved", icon: "savings" }
  ]
};

// Utility Functions
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(amount);
};

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

// Animation Variants
const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4 } }
};

const slideUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.3 } }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

// Components
const Header = ({ darkMode, setDarkMode, role, setRole, sidebarOpen, setSidebarOpen }) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left Section */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Menu className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            </button>
            
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                <Wallet className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                FinanceFlow
              </span>
            </div>
            
            <div className="hidden md:flex items-center gap-2 ml-6 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-sm text-slate-600 dark:text-slate-300">Personal Account</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </div>
          </div>
          
          {/* Center - Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search transactions, categories..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border-0 focus:ring-2 focus:ring-violet-500/50 text-sm"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-xs text-slate-400">
                <span>⌘F</span>
              </div>
            </div>
          </div>
          
          {/* Right Section */}
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <MessageCircle className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            </button>
            
            <button className="relative p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <Bell className="w-5 h-5 text-slate-600 dark:text-slate-300" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-amber-500" />
              ) : (
                <Moon className="w-5 h-5 text-slate-600" />
              )}
            </button>
            
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold">
                  {mockData.user.avatar}
                </div>
                <div className="hidden lg:block text-left">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{mockData.user.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{mockData.user.email}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>
              
              <AnimatePresence>
                {showProfileMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-56 rounded-xl bg-white dark:bg-slate-800 shadow-lg border border-slate-200 dark:border-slate-700 py-2"
                  >
                    <div className="px-4 py-2 border-b border-slate-200 dark:border-slate-700">
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{mockData.user.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{mockData.user.email}</p>
                    </div>
                    <div className="p-2">
                      <label className="text-xs text-slate-500 dark:text-slate-400 mb-1 block">Role</label>
                      <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full text-sm rounded-lg bg-slate-100 dark:bg-slate-700 border-0 px-3 py-2"
                      >
                        <option value="admin">Admin</option>
                        <option value="viewer">Viewer</option>
                      </select>
                    </div>
                    <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700">
                      <Settings className="w-4 h-4" />
                      Settings
                    </button>
                    <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
                      <LogOut className="w-4 h-4" />
                      Sign out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

const Sidebar = ({ currentPage, setCurrentPage, sidebarOpen, setSidebarOpen }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'transactions', label: 'Transactions', icon: FileText },
    { id: 'reports', label: 'Reports', icon: PieChart },
  ];
  
  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>
      
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: sidebarOpen ? 0 : -280 }}
        className={`fixed left-0 top-16 bottom-0 w-64 bg-white dark:bg-slate-900 border-r border-slate-200/50 dark:border-slate-700/50 z-40 lg:translate-x-0 lg:static lg:top-0 transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="p-4">
          <nav className="space-y-1">
            {navItems.map((item, index) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => {
                  setCurrentPage(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  currentPage === item.id
                    ? 'bg-gradient-to-r from-violet-500/10 to-purple-500/10 text-violet-600 dark:text-violet-400 font-medium'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <item.icon className={`w-5 h-5 ${currentPage === item.id ? 'text-violet-600 dark:text-violet-400' : ''}`} />
                {item.label}
              </motion.button>
            ))}
          </nav>
          
          <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700">
            <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl p-4 text-white">
              <h4 className="font-semibold mb-1">Upgrade to Pro</h4>
              <p className="text-sm opacity-90 mb-3">Get advanced analytics and more features</p>
              <button className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
};

const BalanceCard = ({ account, isPrimary }) => {
  const [copied, setCopied] = useState(false);
  
  const handleCopy = () => {
    navigator.clipboard.writeText(account.number.replace(/\s/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  return (
    <motion.div
      variants={slideUp}
      className={`relative overflow-hidden rounded-2xl ${
        isPrimary
          ? 'bg-gradient-to-br from-violet-500 to-purple-600 text-white'
          : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'
      } p-6`}
    >
      {isPrimary && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      )}
      
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <span className={`text-sm ${isPrimary ? 'text-white/80' : 'text-slate-500 dark:text-slate-400'}`}>
            {account.name}
          </span>
          {isPrimary && (
            <div className="flex gap-2">
              <button className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors">
                <Send className="w-4 h-4" />
              </button>
              <button className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors">
                <ArrowDownRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
        
        <div className="mb-4">
          <p className="text-3xl font-bold mb-1">{formatCurrency(account.balance)}</p>
          <p className={`text-sm ${isPrimary ? 'text-white/80' : 'text-slate-500 dark:text-slate-400'}`}>
            +6.7% compare to last month
          </p>
        </div>
        
        <div className="flex items-center justify-between">
          <div className={`flex items-center gap-2 ${isPrimary ? 'text-white/90' : 'text-slate-600 dark:text-slate-300'}`}>
            <span className="font-mono text-sm">{account.number}</span>
            <button
              onClick={handleCopy}
              className={`p-1 rounded ${isPrimary ? 'hover:bg-white/20' : 'hover:bg-slate-100 dark:hover:bg-slate-700'}`}
            >
              {copied ? (
                <Check className="w-4 h-4 text-green-500" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
          
          {isPrimary && (
            <button className="px-4 py-2 bg-white text-violet-600 rounded-lg text-sm font-medium hover:bg-white/90 transition-colors">
              Send Money
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const StatCard = ({ title, value, change, icon: Icon, trend, color }) => {
  const isPositive = trend === 'positive';
  
  return (
    <motion.div
      variants={slideUp}
      whileHover={{ y: -4 }}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className={`flex items-center gap-1 text-sm font-medium ${
          isPositive ? 'text-green-600' : 'text-red-600'
        }`}>
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          {Math.abs(change)}%
        </div>
      </div>
      
      <div>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{title}</p>
        <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
        <p className={`text-sm mt-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? '+' : ''}{change}% compared to last month
        </p>
      </div>
    </motion.div>
  );
};

const BalanceChart = ({ data }) => {
  const [activeSeries, setActiveSeries] = useState({ income: true, expenses: true, balance: true });
  
  const maxValue = Math.max(...data.map(d => Math.max(d.income, d.expenses, d.balance)));
  
  return (
    <motion.div
      variants={slideUp}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Statistics</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Monthly income vs expenses</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-sm font-medium">
          <Activity className="w-4 h-4" />
          Monthly
        </button>
      </div>
      
      {/* Legend */}
      <div className="flex gap-6 mb-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={activeSeries.income}
            onChange={(e) => setActiveSeries({ ...activeSeries, income: e.target.checked })}
            className="w-4 h-4 rounded text-green-500"
          />
          <span className="text-sm text-slate-600 dark:text-slate-300">Total Income</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={activeSeries.expenses}
            onChange={(e) => setActiveSeries({ ...activeSeries, expenses: e.target.checked })}
            className="w-4 h-4 rounded text-orange-500"
          />
          <span className="text-sm text-slate-600 dark:text-slate-300">Total Expenses</span>
        </label>
      </div>
      
      {/* Chart */}
      <div className="relative h-64">
        <svg className="w-full h-full" viewBox="0 0 800 250">
          {/* Grid lines */}
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={i}
              x1="0"
              y1={i * 62.5}
              x2="800"
              y2={i * 62.5}
              stroke="currentColor"
              className="text-slate-200 dark:text-slate-700"
              strokeWidth="1"
            />
          ))}
          
          {/* Income Line */}
          {activeSeries.income && (
            <>
              <path
                d={`M ${data.map((d, i) => `${(i / (data.length - 1)) * 800},${250 - (d.income / maxValue) * 250}`).join(' L ')}`}
                fill="none"
                stroke="#22c55e"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {data.map((d, i) => (
                <circle
                  key={`income-${i}`}
                  cx={(i / (data.length - 1)) * 800}
                  cy={250 - (d.income / maxValue) * 250}
                  r="4"
                  fill="#22c55e"
                  className="opacity-0 hover:opacity-100 transition-opacity"
                />
              ))}
            </>
          )}
          
          {/* Expenses Line */}
          {activeSeries.expenses && (
            <>
              <path
                d={`M ${data.map((d, i) => `${(i / (data.length - 1)) * 800},${250 - (d.expenses / maxValue) * 250}`).join(' L ')}`}
                fill="none"
                stroke="#f97316"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {data.map((d, i) => (
                <circle
                  key={`expenses-${i}`}
                  cx={(i / (data.length - 1)) * 800}
                  cy={250 - (d.expenses / maxValue) * 250}
                  r="4"
                  fill="#f97316"
                  className="opacity-0 hover:opacity-100 transition-opacity"
                />
              ))}
            </>
          )}
        </svg>
        
        {/* X-axis labels */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-slate-400">
          {data.map((d) => (
            <span key={d.month}>{d.month}</span>
          ))}
        </div>
      </div>
      
      {/* Summary */}
      <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Average Income</p>
          <p className="text-xl font-bold text-slate-900 dark:text-white">$10,389.49</p>
          <p className="text-sm text-green-600">+9.8% compare to last month</p>
        </div>
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Average Expenses</p>
          <p className="text-xl font-bold text-slate-900 dark:text-white">$6,726.92</p>
          <p className="text-sm text-red-600">+8.7% compare to last month</p>
        </div>
      </div>
    </motion.div>
  );
};

const SpendingBreakdown = ({ categories }) => {
  const total = categories.reduce((sum, cat) => sum + cat.amount, 0);
  const colors = ['#8B5CF6', '#A78BFA', '#C4B5FD', '#DDD6FE', '#EDE9FE', '#F3E8FF', '#FAF5FF'];
  
  let cumulativePercentage = 0;
  const segments = categories.map((cat, index) => {
    const percentage = (cat.amount / total) * 100;
    const startAngle = (cumulativePercentage / 100) * 360;
    const endAngle = ((cumulativePercentage + percentage) / 100) * 360;
    cumulativePercentage += percentage;
    
    const startRad = (startAngle - 90) * (Math.PI / 180);
    const endRad = (endAngle - 90) * (Math.PI / 180);
    
    const x1 = 50 + 40 * Math.cos(startRad);
    const y1 = 50 + 40 * Math.sin(startRad);
    const x2 = 50 + 40 * Math.cos(endRad);
    const y2 = 50 + 40 * Math.sin(endRad);
    
    const largeArcFlag = percentage > 50 ? 1 : 0;
    
    return {
      ...cat,
      path: `M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2} Z`,
      color: colors[index % colors.length]
    };
  });
  
  return (
    <motion.div
      variants={slideUp}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">All Expenses</h3>
        <div className="flex gap-4 mt-2">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Daily</p>
            <p className="text-sm font-medium text-slate-900 dark:text-white">{formatCurrency(682.20)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Weekly</p>
            <p className="text-sm font-medium text-slate-900 dark:text-white">{formatCurrency(2183.26)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Monthly</p>
            <p className="text-sm font-medium text-slate-900 dark:text-white">{formatCurrency(6638.72)}</p>
          </div>
        </div>
      </div>
      
      {/* Donut Chart */}
      <div className="relative mb-6">
        <svg viewBox="0 0 100 100" className="w-48 h-48 mx-auto">
          {segments.map((segment, index) => (
            <motion.path
              key={segment.category}
              d={segment.path}
              fill={segment.color}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="cursor-pointer hover:opacity-80 transition-opacity"
            />
          ))}
          <circle cx="50" cy="50" r="25" className="fill-white dark:fill-slate-800" />
        </svg>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-xs text-slate-500 dark:text-slate-400">Total</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">{formatCurrency(total)}</p>
          </div>
        </div>
      </div>
      
      {/* Legend */}
      <div className="space-y-2">
        {categories.slice(0, 4).map((category, index) => (
          <motion.div
            key={category.category}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: colors[index] }}
              ></div>
              <span className="text-sm text-slate-600 dark:text-slate-300">{category.category}</span>
            </div>
            <span className="text-sm font-medium text-slate-900 dark:text-white">{category.percentage}%</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const InsightCard = ({ insight, index }) => {
  const icons = {
    shopping: CreditCard,
    trend: TrendingUp,
    average: BarChart3,
    savings: PieChart
  };
  
  const Icon = icons[insight.icon] || Activity;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="bg-gradient-to-br from-violet-50 to-purple-50 dark:from-slate-800 dark:to-slate-800/50 rounded-xl p-4 border border-violet-100 dark:border-slate-700"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
          <Icon className="w-5 h-5 text-white" />
        </div>
        <span className="text-xs font-medium text-green-600 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-full">
          {insight.change}
        </span>
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{insight.title}</p>
      <p className="text-lg font-bold text-slate-900 dark:text-white">{insight.value}</p>
    </motion.div>
  );
};

const TransactionModal = ({ isOpen, onClose, transaction, onSave, role }) => {
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'Shopping',
    type: 'expense',
    date: new Date().toISOString().split('T')[0]
  });
  
  useEffect(() => {
    if (transaction) {
      setFormData({
        description: transaction.description || '',
        amount: transaction.amount?.toString() || '',
        category: transaction.category || 'Shopping',
        type: transaction.type || 'expense',
        date: transaction.date || new Date().toISOString().split('T')[0]
      });
    } else {
      setFormData({
        description: '',
        amount: '',
        category: 'Shopping',
        type: 'expense',
        date: new Date().toISOString().split('T')[0]
      });
    }
  }, [transaction, isOpen]);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      amount: parseFloat(formData.amount),
      id: transaction?.id || Date.now(),
      status: 'completed'
    });
    onClose();
  };
  
  if (!isOpen) return null;
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-md p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {transaction ? 'Edit Transaction' : 'Add Transaction'}
            </h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-slate-500" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Description
              </label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 border-0 focus:ring-2 focus:ring-violet-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Amount
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 border-0 focus:ring-2 focus:ring-violet-500"
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 border-0 focus:ring-2 focus:ring-violet-500"
                >
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 border-0 focus:ring-2 focus:ring-violet-500"
                >
                  <option value="Shopping">Shopping</option>
                  <option value="Food & Dining">Food & Dining</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Transportation">Transportation</option>
                  <option value="Utilities">Utilities</option>
                  <option value="Health & Fitness">Health & Fitness</option>
                  <option value="Income">Income</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Date
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 border-0 focus:ring-2 focus:ring-violet-500"
                required
              />
            </div>
            
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 text-white font-medium hover:opacity-90 transition-opacity"
              >
                {transaction ? 'Save Changes' : 'Add Transaction'}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const TransactionsTable = ({ transactions, onEdit, onDelete, role }) => {
  const [confirmDelete, setConfirmDelete] = useState(null);
  
  const handleDelete = (id) => {
    if (confirmDelete === id) {
      onDelete(id);
      setConfirmDelete(null);
    } else {
      setConfirmDelete(id);
      setTimeout(() => setConfirmDelete(null), 3000);
    }
  };
  
  return (
    <motion.div
      variants={slideUp}
      className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden"
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700">
              <th className="text-left px-6 py-4 text-sm font-medium text-slate-500 dark:text-slate-400">Date</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-slate-500 dark:text-slate-400">Description</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-slate-500 dark:text-slate-400">Category</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-slate-500 dark:text-slate-400">Type</th>
              <th className="text-right px-6 py-4 text-sm font-medium text-slate-500 dark:text-slate-400">Amount</th>
              {role === 'admin' && (
                <th className="text-right px-6 py-4 text-sm font-medium text-slate-500 dark:text-slate-400">Actions</th>
              )}
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction, index) => (
              <motion.tr
                key={transaction.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
              >
                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">
                  {formatDate(transaction.date)}
                </td>
                <td className="px-6 py-4">
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{transaction.description}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">{transaction.status}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300">
                    {transaction.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                    transaction.type === 'income'
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                      : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
                  }`}>
                    {transaction.type === 'income' && <ArrowUpRight className="w-3 h-3 mr-1" />}
                    {transaction.type === 'expense' && <ArrowDownRight className="w-3 h-3 mr-1" />}
                    {transaction.type}
                  </span>
                </td>
                <td className={`px-6 py-4 text-right text-sm font-semibold ${
                  transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                </td>
                {role === 'admin' && (
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onEdit(transaction)}
                        className="p-2 hover:bg-violet-100 dark:hover:bg-violet-900/30 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                      </button>
                      <button
                        onClick={() => handleDelete(transaction.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          confirmDelete === transaction.id
                            ? 'bg-red-100 dark:bg-red-900/30'
                            : 'hover:bg-red-100 dark:hover:bg-red-900/30'
                        }`}
                        title={confirmDelete === transaction.id ? 'Click again to confirm' : 'Delete'}
                      >
                        {confirmDelete === transaction.id ? (
                          <Check className="w-4 h-4 text-red-600" />
                        ) : (
                          <Trash2 className="w-4 h-4 text-red-600" />
                        )}
                      </button>
                    </div>
                  </td>
                )}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

const DashboardView = ({ data, onEditTransaction, onDeleteTransaction, role }) => {
  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-6"
    >
      {/* Balance Card */}
      <BalanceCard account={data.accounts[0]} isPrimary={true} />
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Monthly Income"
          value={formatCurrency(data.monthlyData.income)}
          change={data.monthlyData.incomeChange}
          icon={TrendingUp}
          trend="positive"
          color="bg-gradient-to-br from-green-500 to-emerald-600"
        />
        <StatCard
          title="Monthly Expenses"
          value={formatCurrency(data.monthlyData.expenses)}
          change={Math.abs(data.monthlyData.expensesChange)}
          icon={TrendingDown}
          trend="negative"
          color="bg-gradient-to-br from-red-500 to-rose-600"
        />
        <StatCard
          title="Total Transactions"
          value={data.transactions.length.toString()}
          change={12.5}
          icon={CreditCard}
          trend="positive"
          color="bg-gradient-to-br from-violet-500 to-purple-600"
        />
      </div>
      
      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <BalanceChart data={data.balanceHistory} />
        </div>
        <SpendingBreakdown categories={data.categoryBreakdown} />
      </div>
      
      {/* Insights */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Quick Insights</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.insights.map((insight, index) => (
            <InsightCard key={insight.title} insight={insight} index={index} />
          ))}
        </div>
      </div>
      
      {/* Recent Transactions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Transactions</h3>
          <button className="text-sm text-violet-600 dark:text-violet-400 font-medium hover:underline">
            View All
          </button>
        </div>
        <TransactionsTable
          transactions={data.transactions.slice(0, 5)}
          onEdit={onEditTransaction}
          onDelete={onDeleteTransaction}
          role={role}
        />
      </div>
    </motion.div>
  );
};

const TransactionsView = ({ transactions, onEditTransaction, onDeleteTransaction, role }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  
  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           t.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'all' || t.type === filterType;
      const matchesCategory = filterCategory === 'all' || t.category === filterCategory;
      return matchesSearch && matchesType && matchesCategory;
    });
  }, [transactions, searchTerm, filterType, filterCategory]);
  
  const categories = [...new Set(transactions.map(t => t.category))];
  
  const handleExport = () => {
    const csv = [
      ['Date', 'Description', 'Category', 'Type', 'Amount'].join(','),
      ...filteredTransactions.map(t =>
        [t.date, t.description, t.category, t.type, t.amount].join(',')
      )
    ].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
  };
  
  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Transactions</h2>
          <p className="text-slate-500 dark:text-slate-400">Manage and track all your transactions</p>
        </div>
        <div className="flex gap-3">
          {role === 'admin' && (
            <button
              onClick={() => onEditTransaction(null)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
            >
              <Plus className="w-4 h-4" />
              Add Transaction
            </button>
          )}
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>
      
      {/* Search & Filters */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 border-0 focus:ring-2 focus:ring-violet-500"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-xl font-medium"
          >
            <Filter className="w-4 h-4" />
            Filters
            {showFilters ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
        
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 mt-4 border-t border-slate-200 dark:border-slate-700">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Type
                  </label>
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 border-0 focus:ring-2 focus:ring-violet-500"
                  >
                    <option value="all">All Types</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Category
                  </label>
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 border-0 focus:ring-2 focus:ring-violet-500"
                  >
                    <option value="all">All Categories</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Transactions Table */}
      {filteredTransactions.length > 0 ? (
        <TransactionsTable
          transactions={filteredTransactions}
          onEdit={onEditTransaction}
          onDelete={onDeleteTransaction}
          role={role}
        />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white dark:bg-slate-800 rounded-2xl p-12 border border-slate-200 dark:border-slate-700 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No transactions found</h3>
          <p className="text-slate-500 dark:text-slate-400">Try adjusting your search or filters</p>
        </motion.div>
      )}
    </motion.div>
  );
};

// Main App Component
export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  
  const [role, setRole] = useState(() => {
    const saved = localStorage.getItem('role');
    return saved || 'admin';
  });
  
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [data, setData] = useState(mockData);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);
  
  useEffect(() => {
    localStorage.setItem('role', role);
  }, [role]);
  
  const handleSaveTransaction = (transaction) => {
    setData((prev) => ({
      ...prev,
      transactions: editingTransaction
        ? prev.transactions.map((t) => (t.id === transaction.id ? transaction : t))
        : [transaction, ...prev.transactions]
    }));
    setEditingTransaction(null);
  };
  
  const handleEditTransaction = (transaction) => {
    setEditingTransaction(transaction);
    setModalOpen(true);
  };
  
  const handleDeleteTransaction = (id) => {
    setData((prev) => ({
      ...prev,
      transactions: prev.transactions.filter((t) => t.id !== id)
    }));
  };
  
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <DashboardView
            data={data}
            onEditTransaction={handleEditTransaction}
            onDeleteTransaction={handleDeleteTransaction}
            role={role}
          />
        );
      case 'transactions':
        return (
          <TransactionsView
            transactions={data.transactions}
            onEditTransaction={handleEditTransaction}
            onDeleteTransaction={handleDeleteTransaction}
            role={role}
          />
        );
      default:
        return (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Coming Soon</h2>
            <p className="text-slate-500 dark:text-slate-400">This feature is under development</p>
          </div>
        );
    }
  };
  
  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300`}>
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        role={role}
        setRole={setRole}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      
      <div className="flex">
        <Sidebar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />
        
        <main className="flex-1 p-6 lg:p-8 overflow-auto">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-7xl mx-auto"
          >
            {/* Welcome Section */}
            {currentPage === 'dashboard' && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                  Good morning, {data.user.name.split(' ')[0]}
                </h1>
                <p className="text-slate-500 dark:text-slate-400">Here's your financial report</p>
              </motion.div>
            )}
            
            {renderPage()}
          </motion.div>
        </main>
      </div>
      
      <TransactionModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingTransaction(null);
        }}
        transaction={editingTransaction}
        onSave={handleSaveTransaction}
        role={role}
      />
    </div>
  );
}
