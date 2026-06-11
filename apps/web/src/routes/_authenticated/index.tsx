import { createFileRoute } from '@tanstack/react-router';
import {
  Calendar,
  Check,
  Edit,
  List,
  Minus,
  MoreHorizontal,
  Plus,
  Trash2,
  TrendingDown,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import {
  type Transaction,
  type TransactionInput,
  useCreateTransaction,
  useDeleteTransaction,
  useTransactions,
  useUpdateTransaction,
} from '@/lib/hooks';

export const Route = createFileRoute('/_authenticated/')({
  component: DashboardPage,
});

// ─── Category config ───────────────────────────────────────────

const CATEGORIES: Record<string, { label: string; icon: string }> = {
  salary: { label: '工资', icon: '💰' },
  parttime: { label: '兼职', icon: '⏰' },
  investment: { label: '投资', icon: '📈' },
  bonus: { label: '红包', icon: '🎁' },
  other_income: { label: '其他收入', icon: '➕' },
  food: { label: '餐饮', icon: '🍜' },
  transport: { label: '交通', icon: '🚗' },
  shopping: { label: '购物', icon: '🛍' },
  housing: { label: '住房', icon: '🏠' },
  entertainment: { label: '娱乐', icon: '🎵' },
  medical: { label: '医疗', icon: '💊' },
  education: { label: '教育', icon: '📚' },
  other_expense: { label: '其他支出', icon: '📌' },
};

const INCOME_CATS = ['salary', 'parttime', 'investment', 'bonus', 'other_income'];
const EXPENSE_CATS = [
  'food',
  'transport',
  'shopping',
  'housing',
  'entertainment',
  'medical',
  'education',
  'other_expense',
];

function getCatLabel(cat: string) {
  return CATEGORIES[cat]?.label || cat;
}
function getCatIcon(cat: string) {
  return CATEGORIES[cat]?.icon || '📌';
}
function formatCurrency(n: number) {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    minimumFractionDigits: 2,
  }).format(n);
}
function formatDate(d: string) {
  const dt = new Date(d);
  return `${String(dt.getMonth() + 1).padStart(2, '0')}月${String(dt.getDate()).padStart(2, '0')}日`;
}

// ─── Dashboard Page ────────────────────────────────────────────

function DashboardPage() {
  const [filter, setFilter] = useState('all');
  const [showAdd, setShowAdd] = useState(false);
  const [editTx, setEditTx] = useState<Transaction | null>(null);

  const { data, isLoading } = useTransactions(filter !== 'all' ? filter : undefined);
  const createTx = useCreateTransaction();
  const updateTx = useUpdateTransaction();
  const deleteTx = useDeleteTransaction();

  const transactions = data?.list || [];

  const summary = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = transactions
      .filter(t => t.type === 'expense')
      .reduce((s, t) => s + t.amount, 0);
    return { income, expense, balance: income - expense };
  }, [transactions]);

  return (
    <main className="flex-1 p-7 px-8 max-w-[960px] w-full max-md:p-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[22px] font-bold max-md:text-lg">记账本</h2>
        <Button className="max-md:hidden" onClick={() => setShowAdd(true)}>
          <Plus size={18} />
          记一笔
        </Button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4 mb-6 max-md:grid-cols-1 max-md:gap-2.5">
        <Card className="p-[18px_20px]">
          <CardHeader className="p-0 mb-2">
            <CardTitle className="flex items-center gap-1.5">
              <Wallet size={16} className="text-primary-600" />
              当前余额
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div
              className={`text-2xl font-bold tracking-[-.5px] ${summary.balance >= 0 ? 'text-primary-600' : 'text-danger-600'}`}
            >
              {formatCurrency(summary.balance)}
            </div>
          </CardContent>
        </Card>
        <Card className="p-[18px_20px]">
          <CardHeader className="p-0 mb-2">
            <CardTitle className="flex items-center gap-1.5">
              <TrendingUp size={16} className="text-success-600" />
              收入
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="text-2xl font-bold tracking-[-.5px] text-success-600">
              {formatCurrency(summary.income)}
            </div>
          </CardContent>
        </Card>
        <Card className="p-[18px_20px]">
          <CardHeader className="p-0 mb-2">
            <CardTitle className="flex items-center gap-1.5">
              <TrendingDown size={16} className="text-danger-600" />
              支出
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="text-2xl font-bold tracking-[-.5px] text-danger-600">
              {formatCurrency(summary.expense)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter tabs */}
      <ToggleGroup value={filter} onValueChange={v => v && setFilter(v)} className="mb-5 w-fit">
        <ToggleGroupItem value="all">全部</ToggleGroupItem>
        <ToggleGroupItem value="income">收入</ToggleGroupItem>
        <ToggleGroupItem value="expense">支出</ToggleGroupItem>
      </ToggleGroup>

      {/* Transaction list */}
      {isLoading ? (
        <div className="text-center py-16 text-text-secondary">加载中...</div>
      ) : transactions.length === 0 ? (
        <Card className="text-center py-16">
          <List size={48} className="text-text-muted mx-auto" />
          <p className="mt-3 text-text-secondary">暂无记录</p>
          <Button className="mt-4" onClick={() => setShowAdd(true)}>
            <Plus size={16} />
            记第一笔
          </Button>
        </Card>
      ) : (
        <div className="flex flex-col gap-2">
          {transactions.map(tx => (
            <TransactionRow
              key={tx.id}
              tx={tx}
              onEdit={() => setEditTx(tx)}
              onDelete={() => {
                if (confirm('确定删除这条记录吗？')) deleteTx.mutate(tx.id);
              }}
            />
          ))}
        </div>
      )}

      {/* FAB - mobile */}
      <button
        type="button"
        className="hidden max-md:flex fixed bottom-6 right-6 w-14 h-14 rounded-full bg-primary-600 text-white shadow-lg items-center justify-center z-20 hover:bg-primary-700 hover:scale-105 transition"
        onClick={() => setShowAdd(true)}
      >
        <Plus size={24} />
      </button>

      {/* Add / Edit modal */}
      <Dialog
        open={showAdd || !!editTx}
        onOpenChange={open => {
          if (!open) {
            setShowAdd(false);
            setEditTx(null);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editTx ? '编辑记录' : '记一笔'}</DialogTitle>
          </DialogHeader>
          <TransactionForm
            tx={editTx}
            onSave={input => {
              if (editTx) {
                updateTx.mutate({ id: editTx.id, ...input });
              } else {
                createTx.mutate(input);
              }
              setShowAdd(false);
              setEditTx(null);
            }}
            isSaving={createTx.isPending || updateTx.isPending}
          />
        </DialogContent>
      </Dialog>
    </main>
  );
}

// ─── Transaction Row ───────────────────────────────────────────

function TransactionRow({
  tx,
  onEdit,
  onDelete,
}: {
  tx: Transaction;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const [showActions, setShowActions] = useState(false);
  const isIncome = tx.type === 'income';
  const sign = isIncome ? '+' : '-';
  const color = isIncome ? 'text-success-600' : 'text-danger-600';
  const bg = isIncome ? 'bg-success-50' : 'bg-danger-50';

  return (
    <div className="flex items-center gap-3.5 p-[14px_18px] bg-white rounded-[14px] border border-border-light shadow-sm hover:border-border hover:shadow-md transition relative">
      <div
        className={`w-[42px] h-[42px] rounded-[10px] flex items-center justify-center flex-shrink-0 ${bg}`}
      >
        <span className="text-xl">{getCatIcon(tx.category)}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-text mb-0.5 truncate">
          {tx.note || getCatLabel(tx.category)}
        </div>
        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <span className="px-2 py-px rounded-[10px] bg-bg text-[11px] font-medium">
            {getCatLabel(tx.category)}
          </span>
          <span>{formatDate(tx.date)}</span>
        </div>
      </div>
      <div className={`text-base font-bold font-mono whitespace-nowrap tracking-[-.3px] ${color}`}>
        {sign}
        {formatCurrency(tx.amount)}
      </div>
      <div className="relative flex-shrink-0">
        <button
          type="button"
          className="p-1.5 rounded-md hover:bg-border-light transition"
          onClick={() => setShowActions(!showActions)}
        >
          <MoreHorizontal size={18} className="text-text-muted" />
        </button>
        {showActions && (
          <div className="absolute right-0 top-full mt-1 bg-white rounded-[10px] border border-border shadow-lg p-1 z-10 min-w-[120px]">
            <button
              type="button"
              className="flex items-center gap-2 px-2.5 py-2 rounded-md text-[13px] font-medium hover:bg-bg w-full text-left"
              onClick={() => {
                onEdit();
                setShowActions(false);
              }}
            >
              <Edit size={15} />
              编辑
            </button>
            <button
              type="button"
              className="flex items-center gap-2 px-2.5 py-2 rounded-md text-[13px] font-medium text-danger-600 hover:bg-bg w-full text-left"
              onClick={() => {
                onDelete();
                setShowActions(false);
              }}
            >
              <Trash2 size={15} />
              删除
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Transaction Form ──────────────────────────────────────────

function TransactionForm({
  tx,
  onSave,
  isSaving,
}: {
  tx: Transaction | null;
  onSave: (input: TransactionInput) => void;
  isSaving: boolean;
}) {
  const isEdit = !!tx;
  const [type, setType] = useState<'income' | 'expense'>(tx?.type || 'expense');
  const [amount, setAmount] = useState(tx ? String(tx.amount) : '');
  const [category, setCategory] = useState(tx?.category || 'food');
  const [date, setDate] = useState(tx?.date || new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState(tx?.note || '');
  const [error, setError] = useState('');

  const cats = type === 'income' ? INCOME_CATS : EXPENSE_CATS;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const num = parseFloat(amount);
    if (!amount || Number.isNaN(num) || num <= 0) {
      setError('请输入有效的金额');
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      setError('请输入有效日期');
      return;
    }
    onSave({ type, amount: num, category, date, note: note.trim() });
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && (
        <div className="flex items-center gap-2 px-3.5 py-2.5 bg-danger-50 rounded-md text-danger-600 text-[13px] font-medium mb-4">
          {error}
        </div>
      )}

      {/* Type toggle */}
      <div className="flex gap-2 mb-5">
        <button
          type="button"
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-[10px] text-sm font-semibold border-2 transition ${
            type === 'expense'
              ? 'border-danger-600 bg-danger-50 text-danger-600'
              : 'border-border bg-white hover:bg-bg'
          }`}
          onClick={() => setType('expense')}
        >
          <Minus size={16} />
          支出
        </button>
        <button
          type="button"
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-[10px] text-sm font-semibold border-2 transition ${
            type === 'income'
              ? 'border-success-600 bg-success-50 text-success-600'
              : 'border-border bg-white hover:bg-bg'
          }`}
          onClick={() => setType('income')}
        >
          <Plus size={16} />
          收入
        </button>
      </div>

      {/* Amount */}
      <div className="flex flex-col gap-1.5 mb-4">
        <Label>金额</Label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 text-lg font-semibold text-text-secondary -translate-y-1/2">
            ¥
          </span>
          <Input
            className="pl-7 text-[22px] font-semibold h-auto"
            type="number"
            step="0.01"
            min="0.01"
            placeholder="0.00"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            autoFocus
          />
        </div>
      </div>

      {/* Category */}
      <div className="flex flex-col gap-1.5 mb-4">
        <Label>分类</Label>
        <div className="grid grid-cols-4 gap-2 max-sm:grid-cols-3">
          {cats.map(c => (
            <button
              key={c}
              type="button"
              className={`flex flex-col items-center gap-1.5 py-2.5 px-1.5 rounded-[10px] border-2 text-[11px] font-medium transition ${
                category === c
                  ? 'border-primary-600 bg-primary-50 text-primary-600 font-semibold'
                  : 'border-border bg-white text-text-secondary hover:border-primary-100 hover:bg-primary-50'
              }`}
              onClick={() => setCategory(c)}
            >
              <span className="text-base">{getCatIcon(c)}</span>
              {getCatLabel(c)}
            </button>
          ))}
        </div>
      </div>

      {/* Date */}
      <div className="flex flex-col gap-1.5 mb-4">
        <Label>日期</Label>
        <div className="relative">
          <Calendar
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
          />
          <Input
            className="pl-10"
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
        </div>
      </div>

      {/* Note */}
      <div className="flex flex-col gap-1.5 mb-4">
        <Label>备注</Label>
        <div className="relative">
          <Edit size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
          <Input
            className="pl-10"
            type="text"
            placeholder="添加备注（可选）"
            value={note}
            onChange={e => setNote(e.target.value)}
          />
        </div>
      </div>

      <div className="flex gap-2.5 mt-[22px]">
        <DialogClose asChild>
          <Button type="button" variant="outline" className="flex-1">
            取消
          </Button>
        </DialogClose>
        <Button type="submit" className="flex-1" disabled={isSaving}>
          <Check size={18} />
          {isSaving ? '保存中...' : isEdit ? '保存' : '添加'}
        </Button>
      </div>
    </form>
  );
}
