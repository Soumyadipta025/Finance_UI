import { createContext, useContext, useReducer, useEffect } from 'react';
import { initialTransactions } from './data';

const initialState = {
  transactions: initialTransactions,
  role: 'admin',
  darkMode: false,
  currentView: 'dashboard',
  sidebarOpen: true,
  searchQuery: '',
  typeFilter: 'all',
  categoryFilter: 'all',
  dateFrom: '',
  dateTo: '',
  sortField: 'date',
  sortDirection: 'desc',
  editingTransaction: null,
  showDeleteConfirm: null,
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload };
    case 'TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode };
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload };
    case 'SET_TYPE_FILTER':
      return { ...state, typeFilter: action.payload };
    case 'SET_CATEGORY_FILTER':
      return { ...state, categoryFilter: action.payload };
    case 'SET_DATE_FROM':
      return { ...state, dateFrom: action.payload };
    case 'SET_DATE_TO':
      return { ...state, dateTo: action.payload };
    case 'SET_SORT':
      return { ...state, sortField: action.payload.field, sortDirection: action.payload.direction };
    case 'RESET_FILTERS':
      return { ...state, searchQuery: '', typeFilter: 'all', categoryFilter: 'all', dateFrom: '', dateTo: '' };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(t => t.id === action.payload.id ? action.payload : t),
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
      };
    case 'SET_EDITING':
      return { ...state, editingTransaction: action.payload };
    case 'SHOW_DELETE_CONFIRM':
      return { ...state, showDeleteConfirm: action.payload };
    case 'LOAD_STATE':
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('financeFlowState');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        dispatch({ type: 'LOAD_STATE', payload: parsed });
      } catch (e) {
        console.error('Failed to load state:', e);
      }
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    const toSave = {
      transactions: state.transactions,
      role: state.role,
      darkMode: state.darkMode,
    };
    localStorage.setItem('financeFlowState', JSON.stringify(toSave));
    
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.transactions, state.role, state.darkMode]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppStore must be used within AppProvider');
  }
  return context;
}
