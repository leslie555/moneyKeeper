import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from './api';

// ─── Types ─────────────────────────────────────────────────────

export interface Transaction {
  id: number;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  note: string;
  date: string;
  createdAt: string;
  userId: number;
}

export interface TransactionListData {
  list: Transaction[];
  total: number;
  page: number;
  pageSize: number;
}

export interface TransactionInput {
  type: 'income' | 'expense';
  amount: number;
  category: string;
  date: string;
  note?: string;
}

// ─── Queries ───────────────────────────────────────────────────

export function useTransactions(type?: string, page = 1, pageSize = 20) {
  const params = new URLSearchParams();
  if (type) params.set('type', type);
  params.set('page', String(page));
  params.set('pageSize', String(pageSize));

  return useQuery({
    queryKey: ['transactions', { type, page, pageSize }],
    queryFn: () => api.get<TransactionListData>(`/transactions?${params}`),
  });
}

// ─── Mutations ─────────────────────────────────────────────────

export function useCreateTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: TransactionInput) => api.post<Transaction>('/transactions', input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
}

export function useUpdateTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...input }: Partial<TransactionInput> & { id: number }) =>
      api.put<Transaction>(`/transactions/${id}`, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
}

export function useDeleteTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => api.delete<null>(`/transactions/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
}
