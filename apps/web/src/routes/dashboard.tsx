import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { useAuth } from '@/lib/auth'
import {
  type Transaction,
  type TransactionInput,
  useCreateTransaction,
  useDeleteTransaction,
  useTransactions,
  useUpdateTransaction,
} from '@/lib/hooks'

export const Route = createFileRoute('/dashboard')({
  component: DashboardPage,
})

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
}

const INCOME_CATS = ['salary', 'parttime', 'investment', 'bonus', 'other_income']
const EXPENSE_CATS = [
  'food',
  'transport',
  'shopping',
  'housing',
  'entertainment',
  'medical',
  'education',
  'other_expense',
]

function getCatLabel(cat: string) {
  return CATEGORIES[cat]?.label || cat
}
function getCatIcon(cat: string) {
  return CATEGORIES[cat]?.icon || '📌'
}

function formatCurrency(n: number) {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    minimumFractionDigits: 2,
  }).format(n)
}

function formatDate(d: string) {
  const dt = new Date(d)
  return `${String(dt.getMonth() + 1).padStart(2, '0')}月${String(dt.getDate()).padStart(2, '0')}日`
}

// ─── Icons ─────────────────────────────────────────────────────

const Icons = {
  plus: <path d="M12 5v14M5 12h14" />,
  edit: (
    <>
      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
    </>
  ),
  trash: (
    <>
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
    </>
  ),
  logOut: (
    <>
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </>
  ),
  user: (
    <>
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  piggy: (
    <>
      <path d="M19 5c-1.5 0-2.8.8-3.5 2H10a4 4 0 00-7.5 1.5c0 .9.3 1.8.9 2.5-.5.9-.7 1.9-.5 2.9.3 1.6 1.6 2.9 3.2 3.2.9.2 1.9 0 2.7-.5l.2.2c1.1 1.1 2.8 1.7 4.5 1.2l1.5-.4c1.2-.3 2.5 0 3.4.8l.5.4c.8.6 2 .5 2.6-.3l.1-.1c.7-.8.6-2-.2-2.7l-.5-.3c-1.1-.7-1.5-2-.9-3.1l.3-.6c.5-.9 1.3-1.5 2.3-1.7 1-.2 2-.1 2.9.3V8c-.4-1.7-1.3-3-2.5-3z" />
      <path d="M12 11v.01" />
    </>
  ),
  wallet: (
    <>
      <path d="M21 12v4a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h14a2 2 0 012 2v2M3 10h18" />
    </>
  ),
  trendingUp: (
    <>
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </>
  ),
  trendingDown: (
    <>
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
      <polyline points="17 18 23 18 23 12" />
    </>
  ),
  moreH: (
    <>
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </>
  ),
  list: (
    <>
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" />
      <line x1="3" y1="18" x2="3.01" y2="18" />
    </>
  ),
  x: (
    <>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </>
  ),
  check: <polyline points="20 6 9 17 4 12" />,
  minus: <path d="M5 12h14" />,
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </>
  ),
  menu: (
    <>
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </>
  ),
}

function SvgIcon({
  d,
  size = 18,
  className = '',
}: {
  d: React.ReactNode
  size?: number
  className?: string
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {d}
    </svg>
  )
}

// ─── Dashboard Page ────────────────────────────────────────────

function DashboardPage() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [filter, setFilter] = useState<string>('all')
  const [showAdd, setShowAdd] = useState(false)
  const [editTx, setEditTx] = useState<Transaction | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const { data, isLoading } = useTransactions(filter !== 'all' ? filter : undefined)
  const createTx = useCreateTransaction()
  const updateTx = useUpdateTransaction()
  const deleteTx = useDeleteTransaction()

  const transactions = data?.list || []

  const summary = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
    const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
    return { income, expense, balance: income - expense }
  }, [transactions])

  const handleLogout = () => {
    logout()
    navigate({ to: '/login' })
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)]">
      {/* Mobile header */}
      <header className="hidden max-md:flex items-center justify-between px-4 py-3 bg-white border-b border-[var(--color-border)] sticky top-0 z-30">
        <button
          className="p-1.5 flex rounded-md"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <SvgIcon d={mobileMenuOpen ? Icons.x : Icons.menu} size={22} />
        </button>
        <span className="flex items-center gap-2 font-bold text-[17px]">
          <SvgIcon d={Icons.piggy} size={22} className="text-primary-600" />
          MoneyKeeper
        </span>
        <button className="p-1.5 flex rounded-md" onClick={handleLogout}>
          <SvgIcon d={Icons.logOut} size={20} />
        </button>
      </header>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div
          className="hidden max-md:block fixed inset-0 bg-black/30 z-50"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="absolute top-0 left-0 w-[280px] h-full bg-white p-5 flex flex-col gap-4 shadow-xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 pb-4 border-b border-[var(--color-border)]">
              <div className="w-[34px] h-[34px] rounded-full bg-primary-600 flex items-center justify-center text-white">
                <SvgIcon d={Icons.user} size={22} />
              </div>
              <div>
                <div className="font-semibold">{user?.username}</div>
                <div className="text-[13px] text-[var(--color-text-secondary)]">欢迎回来</div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2.5 bg-danger-50 text-danger-600 rounded-[10px] font-medium text-sm"
            >
              <SvgIcon d={Icons.logOut} size={18} />
              退出登录
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-[240px] bg-white border-r border-[var(--color-border)] flex flex-col flex-shrink-0 max-md:hidden">
          <div className="px-5 pt-5 pb-4">
            <div className="flex items-center gap-2.5 font-bold text-xl tracking-[-.3px]">
              <SvgIcon d={Icons.piggy} size={28} className="text-primary-600" />
              MoneyKeeper
            </div>
          </div>
          <nav className="flex-1 px-3">
            <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-[10px] bg-primary-50 text-primary-600 font-semibold text-sm">
              <SvgIcon d={Icons.list} size={20} />
              记账本
            </div>
          </nav>
          <div className="p-3 px-4 border-t border-[var(--color-border)]">
            <div className="flex items-center gap-2.5">
              <div className="w-[34px] h-[34px] rounded-full bg-primary-600 flex items-center justify-center text-white flex-shrink-0">
                <SvgIcon d={Icons.user} size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm truncate">{user?.username}</div>
                <div className="text-xs text-[var(--color-text-secondary)]">在线</div>
              </div>
              <button onClick={handleLogout} className="p-1 flex rounded-md" title="退出登录">
                <SvgIcon d={Icons.logOut} size={18} className="text-[var(--color-text-muted)]" />
              </button>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 p-7 px-8 max-w-[960px] w-full max-md:p-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[22px] font-bold max-md:text-lg">记账本</h2>
            <button
              onClick={() => setShowAdd(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-[10px] text-sm font-semibold hover:bg-primary-700 transition max-md:hidden"
            >
              <SvgIcon d={Icons.plus} size={18} />
              记一笔
            </button>
          </div>

          {/* Summary */}
          <div className="grid grid-cols-3 gap-4 mb-6 max-md:grid-cols-1 max-md:gap-2.5">
            <div className="bg-white rounded-[14px] p-[18px_20px] border border-[var(--color-border-light)] shadow-sm">
              <div className="flex items-center gap-1.5 text-[13px] text-[var(--color-text-secondary)] mb-2 font-medium">
                <SvgIcon d={Icons.wallet} size={16} className="text-primary-600" />
                当前余额
              </div>
              <div
                className={`text-2xl font-bold tracking-[-.5px] ${summary.balance >= 0 ? 'text-primary-600' : 'text-danger-600'}`}
              >
                {formatCurrency(summary.balance)}
              </div>
            </div>
            <div className="bg-white rounded-[14px] p-[18px_20px] border border-[var(--color-border-light)] shadow-sm">
              <div className="flex items-center gap-1.5 text-[13px] text-[var(--color-text-secondary)] mb-2 font-medium">
                <SvgIcon d={Icons.trendingUp} size={16} className="text-success-600" />
                收入
              </div>
              <div className="text-2xl font-bold tracking-[-.5px] text-success-600">
                {formatCurrency(summary.income)}
              </div>
            </div>
            <div className="bg-white rounded-[14px] p-[18px_20px] border border-[var(--color-border-light)] shadow-sm">
              <div className="flex items-center gap-1.5 text-[13px] text-[var(--color-text-secondary)] mb-2 font-medium">
                <SvgIcon d={Icons.trendingDown} size={16} className="text-danger-600" />
                支出
              </div>
              <div className="text-2xl font-bold tracking-[-.5px] text-danger-600">
                {formatCurrency(summary.expense)}
              </div>
            </div>
          </div>

          {/* Filter */}
          <div className="flex gap-1.5 mb-5 bg-white rounded-[10px] p-1 border border-[var(--color-border-light)] shadow-sm w-fit">
            {[
              { k: 'all', l: '全部' },
              { k: 'income', l: '收入' },
              { k: 'expense', l: '支出' },
            ].map(t => (
              <button
                key={t.k}
                className={`px-[18px] py-1.5 rounded-md text-[13px] font-medium transition ${filter === t.k ? 'bg-primary-600 text-white font-semibold shadow-sm' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:bg-[var(--color-border-light)]'}`}
                onClick={() => setFilter(t.k)}
              >
                {t.l}
              </button>
            ))}
          </div>

          {/* Transactions */}
          {isLoading ? (
            <div className="text-center py-16 text-[var(--color-text-secondary)]">加载中...</div>
          ) : transactions.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-[14px] border border-[var(--color-border-light)]">
              <SvgIcon
                d={Icons.list}
                size={48}
                className="text-[var(--color-text-muted)] mx-auto"
              />
              <p className="mt-3 text-[var(--color-text-secondary)]">暂无记录</p>
              <button
                onClick={() => setShowAdd(true)}
                className="inline-flex items-center gap-1.5 mt-4 px-6 py-2.5 bg-primary-600 text-white rounded-[10px] text-sm font-semibold hover:bg-primary-700 transition"
              >
                <SvgIcon d={Icons.plus} size={16} />
                记第一笔
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {transactions.map(tx => (
                <TransactionRow
                  key={tx.id}
                  tx={tx}
                  onEdit={() => setEditTx(tx)}
                  onDelete={() => {
                    if (confirm('确定删除这条记录吗？')) deleteTx.mutate(tx.id)
                  }}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* FAB - mobile */}
      <button
        onClick={() => setShowAdd(true)}
        className="hidden max-md:flex fixed bottom-6 right-6 w-14 h-14 rounded-full bg-primary-600 text-white shadow-lg items-center justify-center z-20 hover:bg-primary-700 hover:scale-105 transition"
      >
        <SvgIcon d={Icons.plus} size={24} />
      </button>

      {/* Modal */}
      {(showAdd || editTx) && (
        <TransactionModal
          tx={editTx}
          onSave={input => {
            if (editTx) {
              updateTx.mutate({ id: editTx.id, ...input })
            } else {
              createTx.mutate(input)
            }
            setShowAdd(false)
            setEditTx(null)
          }}
          onClose={() => {
            setShowAdd(false)
            setEditTx(null)
          }}
          isSaving={createTx.isPending || updateTx.isPending}
        />
      )}
    </div>
  )
}

// ─── Transaction Row ───────────────────────────────────────────

function TransactionRow({
  tx,
  onEdit,
  onDelete,
}: {
  tx: Transaction
  onEdit: () => void
  onDelete: () => void
}) {
  const [showActions, setShowActions] = useState(false)
  const isIncome = tx.type === 'income'
  const sign = isIncome ? '+' : '-'
  const color = isIncome ? 'text-success-600' : 'text-danger-600'
  const bg = isIncome ? 'bg-success-50' : 'bg-danger-50'

  return (
    <div className="flex items-center gap-3.5 p-[14px_18px] bg-white rounded-[14px] border border-[var(--color-border-light)] shadow-sm hover:border-[var(--color-border)] hover:shadow-md transition relative">
      <div
        className={`w-[42px] h-[42px] rounded-[10px] flex items-center justify-center flex-shrink-0 ${bg}`}
      >
        <span className="text-xl">{getCatIcon(tx.category)}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-[var(--color-text)] mb-0.5 truncate">
          {tx.note || getCatLabel(tx.category)}
        </div>
        <div className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]">
          <span className="px-2 py-px rounded-[10px] bg-[var(--color-bg)] text-[11px] font-medium">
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
          onClick={() => setShowActions(!showActions)}
          className="p-1.5 flex rounded-md hover:bg-[var(--color-border-light)] transition"
        >
          <SvgIcon d={Icons.moreH} size={18} className="text-[var(--color-text-muted)]" />
        </button>
        {showActions && (
          <div className="absolute right-0 top-full mt-1 bg-white rounded-[10px] border border-[var(--color-border)] shadow-lg p-1 z-10 min-w-[120px]">
            <button
              onClick={() => {
                onEdit()
                setShowActions(false)
              }}
              className="flex items-center gap-2 px-2.5 py-2 rounded-md text-[13px] font-medium hover:bg-[var(--color-bg)] w-full text-left"
            >
              <SvgIcon d={Icons.edit} size={15} />
              编辑
            </button>
            <button
              onClick={() => {
                onDelete()
                setShowActions(false)
              }}
              className="flex items-center gap-2 px-2.5 py-2 rounded-md text-[13px] font-medium text-danger-600 hover:bg-[var(--color-bg)] w-full text-left"
            >
              <SvgIcon d={Icons.trash} size={15} />
              删除
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Transaction Modal ─────────────────────────────────────────

function TransactionModal({
  tx,
  onSave,
  onClose,
  isSaving,
}: {
  tx: Transaction | null
  onSave: (input: TransactionInput) => void
  onClose: () => void
  isSaving: boolean
}) {
  const isEdit = !!tx
  const [type, setType] = useState<'income' | 'expense'>(tx?.type || 'expense')
  const [amount, setAmount] = useState(tx ? String(tx.amount) : '')
  const [category, setCategory] = useState(tx?.category || 'food')
  const [date, setDate] = useState(tx?.date || new Date().toISOString().split('T')[0])
  const [note, setNote] = useState(tx?.note || '')
  const [error, setError] = useState('')

  const cats = type === 'income' ? INCOME_CATS : EXPENSE_CATS

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const num = parseFloat(amount)
    if (!amount || Number.isNaN(num) || num <= 0) {
      setError('请输入有效的金额')
      return
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      setError('请输入有效日期')
      return
    }
    onSave({ type, amount: num, category, date, note: note.trim() })
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-5 z-50"
      onClick={e => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="w-full max-w-[480px] max-h-[90vh] overflow-auto bg-white rounded-[20px] p-7 shadow-xl max-sm:p-5 max-sm:rounded-2xl">
        <div className="flex items-center justify-between mb-[22px]">
          <h3 className="text-lg font-bold">{isEdit ? '编辑记录' : '记一笔'}</h3>
          <button
            onClick={onClose}
            className="p-1 flex rounded-md hover:bg-[var(--color-border-light)]"
          >
            <SvgIcon d={Icons.x} size={20} />
          </button>
        </div>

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
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-[10px] text-sm font-semibold border-2 transition ${type === 'expense' ? 'border-danger-600 bg-danger-50 text-danger-600' : 'border-[var(--color-border)] bg-white hover:bg-[var(--color-bg)]'}`}
              onClick={() => {
                setType('expense')
                if (!isEdit && !EXPENSE_CATS.includes(category)) setCategory('food')
              }}
            >
              <SvgIcon d={Icons.minus} size={16} />
              支出
            </button>
            <button
              type="button"
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-[10px] text-sm font-semibold border-2 transition ${type === 'income' ? 'border-success-600 bg-success-50 text-success-600' : 'border-[var(--color-border)] bg-white hover:bg-[var(--color-bg)]'}`}
              onClick={() => {
                setType('income')
                if (!isEdit && !INCOME_CATS.includes(category)) setCategory('salary')
              }}
            >
              <SvgIcon d={Icons.plus} size={16} />
              收入
            </button>
          </div>

          {/* Amount */}
          <div className="flex flex-col gap-1.5 mb-4">
            <label className="text-[13px] font-semibold text-[var(--color-text)]">金额</label>
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 border border-[var(--color-border)] rounded-[10px] bg-white relative focus-within:border-primary-600 focus-within:shadow-[0_0_0_3px_rgba(37,99,235,.1)]">
              <span className="text-lg font-semibold text-[var(--color-text-secondary)] absolute left-3.5">
                ¥
              </span>
              <input
                className="flex-1 border-none outline-none bg-transparent text-[22px] font-semibold pl-7 text-[var(--color-text)] w-full"
                type="number"
                step="0.01"
                min="0.01"
                placeholder="0.00"
                value={amount}
                onChange={e => setAmount(e.target.value)}
              />
            </div>
          </div>

          {/* Category */}
          <div className="flex flex-col gap-1.5 mb-4">
            <label className="text-[13px] font-semibold text-[var(--color-text)]">分类</label>
            <div className="grid grid-cols-4 gap-2 max-sm:grid-cols-3">
              {cats.map(c => (
                <button
                  key={c}
                  type="button"
                  className={`flex flex-col items-center gap-1.5 py-2.5 px-1.5 rounded-[10px] border-2 text-[11px] font-medium transition ${category === c ? 'border-primary-600 bg-primary-50 text-primary-600 font-semibold' : 'border-[var(--color-border)] bg-white text-[var(--color-text-secondary)] hover:border-primary-100 hover:bg-primary-50'}`}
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
            <label className="text-[13px] font-semibold text-[var(--color-text)]">日期</label>
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 border border-[var(--color-border)] rounded-[10px] bg-white focus-within:border-primary-600 focus-within:shadow-[0_0_0_3px_rgba(37,99,235,.1)]">
              <SvgIcon d={Icons.calendar} size={18} className="text-[var(--color-text-muted)]" />
              <input
                className="flex-1 border-none outline-none bg-transparent text-sm text-[var(--color-text)]"
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
              />
            </div>
          </div>

          {/* Note */}
          <div className="flex flex-col gap-1.5 mb-4">
            <label className="text-[13px] font-semibold text-[var(--color-text)]">备注</label>
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 border border-[var(--color-border)] rounded-[10px] bg-white focus-within:border-primary-600 focus-within:shadow-[0_0_0_3px_rgba(37,99,235,.1)]">
              <SvgIcon d={Icons.edit} size={18} className="text-[var(--color-text-muted)]" />
              <input
                className="flex-1 border-none outline-none bg-transparent text-sm text-[var(--color-text)]"
                type="text"
                placeholder="添加备注（可选）"
                value={note}
                onChange={e => setNote(e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-2.5 mt-[22px]">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-[10px] text-sm font-semibold border border-[var(--color-border)] bg-white hover:bg-[var(--color-bg)] transition"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 flex items-center justify-center gap-1.5 py-3 bg-primary-600 text-white rounded-[10px] text-sm font-semibold hover:bg-primary-700 disabled:opacity-70 transition"
            >
              <SvgIcon d={Icons.check} size={18} />
              {isSaving ? '保存中...' : isEdit ? '保存' : '添加'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
