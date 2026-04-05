import { motion } from 'framer-motion';
import { LayoutDashboard, Receipt, X } from 'lucide-react';
import { useAppStore } from '../store.jsx';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: Receipt },
];

export function Sidebar() {
  const { state, dispatch } = useAppStore();
  const { currentView, sidebarOpen } = state;

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: sidebarOpen ? 0 : -280,
          opacity: sidebarOpen ? 1 : 0,
        }}
        className={`fixed left-0 top-0 h-full w-72 bg-gradient-to-b from-lavender-50 to-white dark:from-slate-900 dark:to-slate-800 border-r border-lavender-200/50 dark:border-lavender-800/50 z-50 lg:translate-x-0 lg:static lg:z-auto transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-lavender-200/50 dark:border-lavender-800/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-lavender-500 to-purple-600 flex items-center justify-center shadow-lg shadow-lavender-500/30">
                  <LayoutDashboard className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-slate-800 dark:text-white">FinanceFlow</span>
              </div>
              <button
                onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
                className="p-2 rounded-lg hover:bg-lavender-100 dark:hover:bg-lavender-800/50 lg:hidden"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <motion.button
                  key={item.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => {
                    dispatch({ type: 'SET_VIEW', payload: item.id });
                    if (window.innerWidth < 1024) {
                      dispatch({ type: 'TOGGLE_SIDEBAR' });
                    }
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-lavender-500 to-purple-600 text-white shadow-lg shadow-lavender-500/30'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-lavender-100 dark:hover:bg-lavender-800/50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </motion.button>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-lavender-200/50 dark:border-lavender-800/50">
            <div className="bg-gradient-to-r from-lavender-100 to-purple-100 dark:from-lavender-900/30 dark:to-purple-900/30 rounded-xl p-4">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Pro Tip</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Switch roles to test different permissions
              </p>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
