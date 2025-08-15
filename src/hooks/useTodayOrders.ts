"use client";

import { useState, useEffect } from 'react';

export interface TodayOrder {
  id: string;
  order_number: string;
  customer_name: string;
  total_amount: number;
  status: string;
  created_at: string;
}

export function useTodayOrders() {
  const [orders, setOrders] = useState<TodayOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTodayOrders = async () => {
    try {
      setLoading(true);
      setError(null);

      // 今日の日付を取得（YYYY-MM-DD形式）
      const today = new Date();
      const todayStr = today.toISOString().split('T')[0];
      const API_URL = process.env.NEXT_PUBLIC_API_CLIENT_URL;
      const url = `${API_URL}/api/admin/orders?date=${todayStr}&per_page=5`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('注文データの取得に失敗しました');
      }

      const data = await response.json();
      console.log('API response:', data);

      if (!data.success) {
        throw new Error(data.message || '注文データの取得に失敗しました');
      }

      console.log('Orders received:', data.orders?.length || 0);
      setOrders(data.orders || []);
    } catch (err) {
      console.error('Today orders fetch error:', err);
      setError(err instanceof Error ? err.message : '予期しないエラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodayOrders();
  }, []);

  return {
    orders,
    loading,
    error,
    refetch: fetchTodayOrders,
  };
}
