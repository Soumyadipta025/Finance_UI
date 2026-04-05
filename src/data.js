export const initialTransactions = [
  { id: 1, date: '2025-01-15', description: 'Salary Deposit', category: 'Salary', type: 'income', amount: 5200 },
  { id: 2, date: '2025-01-14', description: 'Grocery Store', category: 'Food', type: 'expense', amount: 156.32 },
  { id: 3, date: '2025-01-13', description: 'Electric Bill', category: 'Utilities', type: 'expense', amount: 142.50 },
  { id: 4, date: '2025-01-12', description: 'Freelance Project', category: 'Freelance', type: 'income', amount: 850 },
  { id: 5, date: '2025-01-11', description: 'Gas Station', category: 'Transportation', type: 'expense', amount: 65.00 },
  { id: 6, date: '2025-01-10', description: 'Restaurant Dinner', category: 'Food', type: 'expense', amount: 89.45 },
  { id: 7, date: '2025-01-09', description: 'Netflix Subscription', category: 'Entertainment', type: 'expense', amount: 15.99 },
  { id: 8, date: '2025-01-08', description: 'Gym Membership', category: 'Health', type: 'expense', amount: 50.00 },
  { id: 9, date: '2025-01-07', description: 'Online Sale', category: 'Shopping', type: 'expense', amount: 234.99 },
  { id: 10, date: '2025-01-06', description: 'Dividend Payment', category: 'Investment', type: 'income', amount: 320 },
  { id: 11, date: '2025-01-05', description: 'Coffee Shop', category: 'Food', type: 'expense', amount: 12.50 },
  { id: 12, date: '2025-01-04', description: 'Internet Bill', category: 'Utilities', type: 'expense', amount: 79.99 },
  { id: 13, date: '2025-01-03', description: 'Car Insurance', category: 'Insurance', type: 'expense', amount: 185.00 },
  { id: 14, date: '2025-01-02', description: 'Book Purchase', category: 'Education', type: 'expense', amount: 45.00 },
  { id: 15, date: '2025-01-01', description: 'New Year Bonus', category: 'Bonus', type: 'income', amount: 1000 },
  { id: 16, date: '2024-12-28', description: 'Holiday Shopping', category: 'Shopping', type: 'expense', amount: 456.78 },
  { id: 17, date: '2024-12-25', description: 'Gift Cards', category: 'Shopping', type: 'expense', amount: 200.00 },
  { id: 18, date: '2024-12-20', description: 'Consulting Work', category: 'Freelance', type: 'income', amount: 1200 },
  { id: 19, date: '2024-12-18', description: 'Medical Checkup', category: 'Health', type: 'expense', amount: 150.00 },
  { id: 20, date: '2024-12-15', description: 'Salary Deposit', category: 'Salary', type: 'income', amount: 5200 },
];

export const categoryColors = {
  Salary: '#a78bfa',
  Freelance: '#c4b5fd',
  Bonus: '#ddd6fe',
  Investment: '#ede9fe',
  Food: '#fbbf24',
  Utilities: '#f472b6',
  Transportation: '#60a5fa',
  Entertainment: '#34d399',
  Health: '#fb923c',
  Shopping: '#f87171',
  Insurance: '#a78bfa',
  Education: '#22d3ee',
};

export const getCategoryColor = (category) => {
  return categoryColors[category] || '#a78bfa';
};
