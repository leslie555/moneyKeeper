import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { AlertCircle, Eye, EyeOff, Lock, LogIn, PiggyBank, User } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/lib/auth';

export const Route = createFileRoute('/login')({
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!username.trim()) {
      setError('请输入用户名');
      return;
    }
    if (!password) {
      setError('请输入密码');
      return;
    }
    setLoading(true);
    try {
      await login(username.trim(), password);
      navigate({ to: '/' });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : '登录失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-gradient-to-br from-primary-50 via-bg to-[#f1f5f9]">
      <div className="w-full max-w-[400px] bg-white rounded-[20px] p-9 shadow-xl">
        <div className="text-center mb-7">
          <div className="w-16 h-16 rounded-[18px] bg-primary-50 flex items-center justify-center mx-auto mb-4">
            <PiggyBank size={36} color="#2563eb" strokeWidth={1.5} />
          </div>
          <h1 className="text-2xl font-bold text-text mb-1">MoneyKeeper</h1>
          <p className="text-sm text-text-secondary">简洁记账，轻松管理</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {error && (
            <div className="flex items-center gap-2 px-3.5 py-2.5 bg-danger-50 rounded-md text-danger-600 text-[13px] font-medium">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="login-username">用户名</Label>
            <div className="relative">
              <User
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
              />
              <Input
                id="login-username"
                className="pl-10"
                type="text"
                placeholder="请输入用户名"
                value={username}
                onChange={e => setUsername(e.target.value)}
                autoFocus
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="login-password">密码</Label>
            <div className="relative">
              <Lock
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
              />
              <Input
                id="login-password"
                className="pl-10 pr-10"
                type={showPw ? 'text' : 'password'}
                placeholder="请输入密码"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted"
                onClick={() => setShowPw(!showPw)}
              >
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <LogIn size={18} />
            )}
            {loading ? '登录中...' : '登录'}
          </Button>
        </form>

        <p className="text-center mt-5 text-sm text-text-secondary">
          还没有账号？
          <Link to="/register" className="text-primary-600 font-semibold hover:underline">
            立即注册
          </Link>
        </p>
      </div>
    </div>
  );
}
