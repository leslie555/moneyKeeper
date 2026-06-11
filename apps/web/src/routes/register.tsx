import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { type FormEvent, useState } from 'react'
import { useAuth } from '@/lib/auth'

export const Route = createFileRoute('/register')({
  component: RegisterPage,
})

const icons = {
  user: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  lock: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0110 0v4" />
    </svg>
  ),
  eye: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  eyeOff: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  ),
  plusCircle: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  ),
  piggy: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="36"
      height="36"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2563eb"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 5c-1.5 0-2.8.8-3.5 2H10a4 4 0 00-7.5 1.5c0 .9.3 1.8.9 2.5-.5.9-.7 1.9-.5 2.9.3 1.6 1.6 2.9 3.2 3.2.9.2 1.9 0 2.7-.5l.2.2c1.1 1.1 2.8 1.7 4.5 1.2l1.5-.4c1.2-.3 2.5 0 3.4.8l.5.4c.8.6 2 .5 2.6-.3l.1-.1c.7-.8.6-2-.2-2.7l-.5-.3c-1.1-.7-1.5-2-.9-3.1l.3-.6c.5-.9 1.3-1.5 2.3-1.7 1-.2 2-.1 2.9.3V8c-.4-1.7-1.3-3-2.5-3z" />
      <path d="M12 11v.01" />
    </svg>
  ),
  alert: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  ),
}

function RegisterPage() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (!username.trim()) {
      setError('请输入用户名')
      return
    }
    if (username.trim().length < 3) {
      setError('用户名至少3个字符')
      return
    }
    if (password.length < 6) {
      setError('密码至少6位')
      return
    }
    if (password !== confirmPassword) {
      setError('两次密码不一致')
      return
    }
    setLoading(true)
    try {
      await register(username.trim(), password)
      navigate({ to: '/login' })
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : '注册失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-gradient-to-br from-primary-50 via-[var(--color-bg)] to-[#f1f5f9]">
      <div className="w-full max-w-[400px] bg-white rounded-[20px] p-9 shadow-xl">
        <div className="text-center mb-7">
          <div className="w-16 h-16 rounded-[18px] bg-primary-50 flex items-center justify-center mx-auto mb-4">
            {icons.piggy}
          </div>
          <h1 className="text-2xl font-bold text-[var(--color-text)] mb-1">创建账号</h1>
          <p className="text-sm text-[var(--color-text-secondary)]">开始你的记账之旅</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {error && (
            <div className="flex items-center gap-2 px-3.5 py-2.5 bg-danger-50 rounded-md text-danger-600 text-[13px] font-medium">
              {icons.alert}
              {error}
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-semibold text-[var(--color-text)]">用户名</label>
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 border border-[var(--color-border)] rounded-[10px] bg-white transition focus-within:border-primary-600 focus-within:shadow-[0_0_0_3px_rgba(37,99,235,.1)]">
              <span className="text-[var(--color-text-muted)]">{icons.user}</span>
              <input
                className="flex-1 border-none outline-none bg-transparent text-sm text-[var(--color-text)]"
                type="text"
                placeholder="至少3个字符"
                value={username}
                onChange={e => setUsername(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-semibold text-[var(--color-text)]">密码</label>
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 border border-[var(--color-border)] rounded-[10px] bg-white transition focus-within:border-primary-600 focus-within:shadow-[0_0_0_3px_rgba(37,99,235,.1)]">
              <span className="text-[var(--color-text-muted)]">{icons.lock}</span>
              <input
                className="flex-1 border-none outline-none bg-transparent text-sm text-[var(--color-text)]"
                type={showPw ? 'text' : 'password'}
                placeholder="至少6位"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-semibold text-[var(--color-text)]">确认密码</label>
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 border border-[var(--color-border)] rounded-[10px] bg-white transition focus-within:border-primary-600 focus-within:shadow-[0_0_0_3px_rgba(37,99,235,.1)]">
              <span className="text-[var(--color-text-muted)]">{icons.lock}</span>
              <input
                className="flex-1 border-none outline-none bg-transparent text-sm text-[var(--color-text)]"
                type={showPw ? 'text' : 'password'}
                placeholder="再次输入密码"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
              />
              <button type="button" className="p-0.5 flex" onClick={() => setShowPw(!showPw)}>
                <span className="text-[var(--color-text-muted)]">
                  {showPw ? icons.eyeOff : icons.eye}
                </span>
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 w-full py-3 bg-primary-600 text-white rounded-[10px] text-[15px] font-semibold hover:bg-primary-700 disabled:opacity-70 disabled:cursor-not-allowed transition"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              icons.plusCircle
            )}
            {loading ? '注册中...' : '注册'}
          </button>
        </form>

        <p className="text-center mt-5 text-sm text-[var(--color-text-secondary)]">
          已有账号？
          <button
            className="text-primary-600 font-semibold hover:underline"
            onClick={() => navigate({ to: '/login' })}
          >
            返回登录
          </button>
        </p>
      </div>
    </div>
  )
}
