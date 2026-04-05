import { SummaryCards } from './SummaryCards';
import { BalanceChart } from './BalanceChart';
import { SpendingChart } from './SpendingChart';
import { InsightsSection } from './InsightsSection';
import { RecentTransactions } from './RecentTransactions';

export function DashboardView() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Dashboard Overview</h2>
        <p className="text-slate-500 dark:text-slate-400">Your financial health at a glance</p>
      </div>

      {/* Summary Cards */}
      <SummaryCards />

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BalanceChart />
        <SpendingChart />
      </div>

      {/* Insights and Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <InsightsSection />
        <RecentTransactions />
      </div>
    </div>
  );
}
