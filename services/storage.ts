import AsyncStorage from '@react-native-async-storage/async-storage';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Transaction {
  _id: string;
  description: string;
  amount: number;
  date: string; // ISO string
}

export interface Budget {
  _id: string;
  category: string;
  amount: number;
}

export interface Goal {
  _id: string;
  title: string;
  amount: number;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const generateId = (): string =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

async function getAll<T>(key: string): Promise<T[]> {
  const raw = await AsyncStorage.getItem(key);
  return raw ? (JSON.parse(raw) as T[]) : [];
}

async function saveAll<T>(key: string, items: T[]): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(items));
}

// ─── Keys ─────────────────────────────────────────────────────────────────────

const KEYS = {
  TRANSACTIONS: 'finease_transactions',
  BUDGETS: 'finease_budgets',
  GOALS: 'finease_goals',
};

// ─── Transactions ─────────────────────────────────────────────────────────────

export const TransactionStorage = {
  getAll: (): Promise<Transaction[]> => getAll<Transaction>(KEYS.TRANSACTIONS),

  add: async (description: string, amount: number): Promise<Transaction> => {
    const items = await getAll<Transaction>(KEYS.TRANSACTIONS);
    const newItem: Transaction = {
      _id: generateId(),
      description,
      amount,
      date: new Date().toISOString(),
    };
    await saveAll(KEYS.TRANSACTIONS, [...items, newItem]);
    return newItem;
  },

  update: async (
    id: string,
    updates: Partial<Pick<Transaction, 'description' | 'amount' | 'date'>>
  ): Promise<Transaction | null> => {
    const items = await getAll<Transaction>(KEYS.TRANSACTIONS);
    const idx = items.findIndex((t) => t._id === id);
    if (idx === -1) return null;
    items[idx] = { ...items[idx], ...updates };
    await saveAll(KEYS.TRANSACTIONS, items);
    return items[idx];
  },

  delete: async (id: string): Promise<boolean> => {
    const items = await getAll<Transaction>(KEYS.TRANSACTIONS);
    const filtered = items.filter((t) => t._id !== id);
    if (filtered.length === items.length) return false;
    await saveAll(KEYS.TRANSACTIONS, filtered);
    return true;
  },

  getIncome: async (): Promise<Transaction[]> => {
    const items = await getAll<Transaction>(KEYS.TRANSACTIONS);
    return items.filter((t) => t.amount > 0);
  },

  getExpenses: async (): Promise<Transaction[]> => {
    const items = await getAll<Transaction>(KEYS.TRANSACTIONS);
    return items.filter((t) => t.amount < 0);
  },
};

// ─── Budgets ──────────────────────────────────────────────────────────────────

export const BudgetStorage = {
  getAll: (): Promise<Budget[]> => getAll<Budget>(KEYS.BUDGETS),

  add: async (category: string, amount: number): Promise<Budget> => {
    const items = await getAll<Budget>(KEYS.BUDGETS);
    const newItem: Budget = { _id: generateId(), category, amount };
    await saveAll(KEYS.BUDGETS, [...items, newItem]);
    return newItem;
  },

  update: async (
    id: string,
    updates: Partial<Pick<Budget, 'category' | 'amount'>>
  ): Promise<Budget | null> => {
    const items = await getAll<Budget>(KEYS.BUDGETS);
    const idx = items.findIndex((b) => b._id === id);
    if (idx === -1) return null;
    items[idx] = { ...items[idx], ...updates };
    await saveAll(KEYS.BUDGETS, items);
    return items[idx];
  },

  delete: async (id: string): Promise<boolean> => {
    const items = await getAll<Budget>(KEYS.BUDGETS);
    const filtered = items.filter((b) => b._id !== id);
    if (filtered.length === items.length) return false;
    await saveAll(KEYS.BUDGETS, filtered);
    return true;
  },
};

// ─── Goals ────────────────────────────────────────────────────────────────────

export const GoalStorage = {
  getAll: (): Promise<Goal[]> => getAll<Goal>(KEYS.GOALS),

  add: async (title: string, amount: number): Promise<Goal> => {
    const items = await getAll<Goal>(KEYS.GOALS);
    const newItem: Goal = { _id: generateId(), title, amount };
    await saveAll(KEYS.GOALS, [...items, newItem]);
    return newItem;
  },

  update: async (
    id: string,
    updates: Partial<Pick<Goal, 'title' | 'amount'>>
  ): Promise<Goal | null> => {
    const items = await getAll<Goal>(KEYS.GOALS);
    const idx = items.findIndex((g) => g._id === id);
    if (idx === -1) return null;
    items[idx] = { ...items[idx], ...updates };
    await saveAll(KEYS.GOALS, items);
    return items[idx];
  },

  delete: async (id: string): Promise<boolean> => {
    const items = await getAll<Goal>(KEYS.GOALS);
    const filtered = items.filter((g) => g._id !== id);
    if (filtered.length === items.length) return false;
    await saveAll(KEYS.GOALS, filtered);
    return true;
  },
};
