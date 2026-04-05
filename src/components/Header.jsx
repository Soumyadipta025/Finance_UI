import { motion } from 'framer-motion';
import { Sun, Moon, User, ChevronDown, Menu } from 'lucide-react';
import { useAppStore } from '../store.jsx';

export function Header() {
  const { state, dispatch } = useAppStore();
  const { role, darkMode, sidebarOpen } = state;

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-40 backdrop-blur-xl bg-white/70 dark:bg-slate-900/70 border-b border-lavender-200/50 dark:border-lavender-800/50"
    >
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
            className="p-2 rounded-xl hover:bg-lavender-100 dark:hover:bg-lavender-800/50 transition-colors lg:hidden"
          >
            <Menu className="w-5 h-5 text-slate-600 dark:text-slate-300" />
          </button>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-lavender-600 to-purple-600 bg-clip-text text-transparent">
              FinanceFlow
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Your Personal Finance Dashboard</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Role Switcher */}
          <div className="relative group">
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-lavender-50 dark:bg-lavender-900/30 hover:bg-lavender-100 dark:hover:bg-lavender-800/50 transition-all">
              <User className="w-4 h-4 text-lavender-600 dark:text-lavender-400" />
              <span className="text-sm font-medium capitalize text-slate-700 dark:text-slate-200">{role}</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>
            <div className="absolute right-0 mt-2 w-40 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-lavender-200 dark:border-lavender-800 overflow-hidden">
                {['admin', 'viewer'].map((r) => (
                  <button
                    key={r}
                    onClick={() => dispatch({ type: 'SET_ROLE', payload: r })}
                    className={`w-full px-4 py-3 text-left text-sm capitalize transition-colors ${
                      role === r
                        ? 'bg-lavender-50 dark:bg-lavender-900/30 text-lavender-700 dark:text-lavender-300'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-lavender-50 dark:hover:bg-lavender-800/30'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Dark Mode Toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
            className="p-3 rounded-xl bg-lavender-50 dark:bg-lavender-900/30 hover:bg-lavender-100 dark:hover:bg-lavender-800/50 transition-all"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-amber-500" />
            ) : (
              <Moon className="w-5 h-5 text-lavender-600" />
            )}
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}
