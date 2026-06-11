// Mock data & helpers for MoneyKeeper prototype

const INCOME_CATEGORIES = [
  { value: 'salary', label: '工资', icon: 'briefcase' },
  { value: 'parttime', label: '兼职', icon: 'clock' },
  { value: 'investment', label: '投资', icon: 'trending-up' },
  { value: 'bonus', label: '红包', icon: 'gift' },
  { value: 'other_income', label: '其他收入', icon: 'plus-circle' },
];

const EXPENSE_CATEGORIES = [
  { value: 'food', label: '餐饮', icon: 'utensils' },
  { value: 'transport', label: '交通', icon: 'car' },
  { value: 'shopping', label: '购物', icon: 'shopping-bag' },
  { value: 'housing', label: '住房', icon: 'home' },
  { value: 'entertainment', label: '娱乐', icon: 'music' },
  { value: 'medical', label: '医疗', icon: 'heartbeat' },
  { value: 'education', label: '教育', icon: 'book' },
  { value: 'other_expense', label: '其他支出', icon: 'more-horizontal' },
];

function getCategoryLabel(type, value) {
  const list = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  return list.find(c => c.value === value)?.label || value;
}

function getCategoryIcon(type, value) {
  const list = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  return list.find(c => c.value === value)?.icon || 'circle';
}

function getCategories(type) {
  return type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    minimumFractionDigits: 2,
  }).format(amount);
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${month}月${day}日`;
}

const MOCK_TRANSACTIONS = [
  { id: 1, type: 'expense', amount: 128.50, category: 'food', note: '和朋友聚餐', date: '2026-06-10', createdAt: '2026-06-10T12:30:00Z' },
  { id: 2, type: 'income', amount: 15000.00, category: 'salary', note: '6月工资', date: '2026-06-09', createdAt: '2026-06-09T09:00:00Z' },
  { id: 3, type: 'expense', amount: 350.00, category: 'shopping', note: '买了一件T恤', date: '2026-06-09', createdAt: '2026-06-09T15:20:00Z' },
  { id: 4, type: 'expense', amount: 45.00, category: 'transport', note: '打车去公司', date: '2026-06-08', createdAt: '2026-06-08T08:45:00Z' },
  { id: 5, type: 'income', amount: 2000.00, category: 'parttime', note: '周末兼职', date: '2026-06-07', createdAt: '2026-06-07T18:00:00Z' },
  { id: 6, type: 'expense', amount: 68.00, category: 'entertainment', note: '看电影', date: '2026-06-07', createdAt: '2026-06-07T19:30:00Z' },
  { id: 7, type: 'expense', amount: 2500.00, category: 'housing', note: '房租', date: '2026-06-05', createdAt: '2026-06-05T10:00:00Z' },
  { id: 8, type: 'income', amount: 500.00, category: 'bonus', note: '生日红包', date: '2026-06-04', createdAt: '2026-06-04T14:00:00Z' },
  { id: 9, type: 'expense', amount: 32.00, category: 'food', note: '午餐外卖', date: '2026-06-04', createdAt: '2026-06-04T12:00:00Z' },
  { id: 10, type: 'expense', amount: 180.00, category: 'medical', note: '买药', date: '2026-06-03', createdAt: '2026-06-03T16:00:00Z' },
  { id: 11, type: 'income', amount: 800.00, category: 'investment', note: '基金收益', date: '2026-06-02', createdAt: '2026-06-02T09:00:00Z' },
  { id: 12, type: 'expense', amount: 120.00, category: 'education', note: '买书', date: '2026-06-01', createdAt: '2026-06-01T11:00:00Z' },
];

function computeSummary(transactions) {
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  return {
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
  };
}

Object.assign(window, {
  INCOME_CATEGORIES, EXPENSE_CATEGORIES,
  getCategoryLabel, getCategoryIcon, getCategories,
  formatCurrency, formatDate,
  MOCK_TRANSACTIONS, computeSummary,
});
