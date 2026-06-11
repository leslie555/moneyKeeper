import { createFileRoute, Outlet, redirect, useNavigate } from '@tanstack/react-router';
import { List, LogOut, Menu, PiggyBank, User, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/auth';

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: () => {
    const token = localStorage.getItem('token');
    if (!token) throw redirect({ to: '/login' });
  },
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate({ to: '/login' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      {/* Mobile header */}
      <header className="hidden max-md:flex items-center justify-between px-4 py-3 bg-white border-b border-border sticky top-0 z-30">
        <button
          type="button"
          className="p-1.5 rounded-md"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <span className="flex items-center gap-2 font-bold text-[17px]">
          <PiggyBank size={22} color="#2563eb" strokeWidth={1.5} />
          MoneyKeeper
        </span>
        <button type="button" className="p-1.5 rounded-md" onClick={handleLogout}>
          <LogOut size={20} />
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
            <div className="flex items-center gap-3 pb-4 border-b border-border">
              <div className="w-[34px] h-[34px] rounded-full bg-primary-600 flex items-center justify-center text-white">
                <User size={22} />
              </div>
              <div>
                <div className="font-semibold">{user?.username}</div>
                <div className="text-[13px] text-text-secondary">欢迎回来</div>
              </div>
            </div>
            <Button variant="danger" onClick={handleLogout}>
              <LogOut size={18} />
              退出登录
            </Button>
          </div>
        </div>
      )}

      <div className="flex flex-1">
        {/* Desktop sidebar */}
        <aside className="w-[240px] bg-white border-r border-border flex flex-col flex-shrink-0 max-md:hidden">
          <div className="px-5 pt-5 pb-4">
            <div className="flex items-center gap-2.5 font-bold text-xl tracking-[-.3px]">
              <PiggyBank size={28} color="#2563eb" strokeWidth={1.5} />
              MoneyKeeper
            </div>
          </div>
          <nav className="flex-1 px-3">
            <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-[10px] bg-primary-50 text-primary-600 font-semibold text-sm">
              <List size={20} />
              记账本
            </div>
          </nav>
          <div className="p-3 px-4 border-t border-border">
            <div className="flex items-center gap-2.5">
              <div className="w-[34px] h-[34px] rounded-full bg-primary-600 flex items-center justify-center text-white flex-shrink-0">
                <User size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm truncate">{user?.username}</div>
                <div className="text-xs text-text-secondary">在线</div>
              </div>
              <button
                type="button"
                className="p-1 rounded-md"
                onClick={handleLogout}
                title="退出登录"
              >
                <LogOut size={18} className="text-text-muted" />
              </button>
            </div>
          </div>
        </aside>

        {/* Child content */}
        <Outlet />
      </div>
    </div>
  );
}
