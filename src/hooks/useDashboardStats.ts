"use client";

import { useState, useEffect } from 'react';

export interface DashboardStats {
  todayOrdersCount: number;
  monthlyRevenue: number;
  unshippedOrdersCount: number;
  totalOrdersCount: number;
  totalOrdersLastMonth: number; // 先月との比較用
}

export function useDashboardStats() {
  const [stats, setStats] = useState<DashboardStats>({
    todayOrdersCount: 0,
    monthlyRevenue: 0,
    unshippedOrdersCount: 0,
    totalOrdersCount: 0,
    totalOrdersLastMonth: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);

      // 今日の日付を取得
      const today = new Date();
      const todayStr = today.toISOString().split('T')[0];
      
      // 今月の年月を取得
      const currentMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
      
      // 先月の年月を取得
      const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      const lastMonthStr = `${lastMonth.getFullYear()}-${String(lastMonth.getMonth() + 1).padStart(2, '0')}`;

      // 並行してAPIを呼び出し
      const [
        todayOrdersResponse,
        monthlyRevenueResponse,
        unshippedOrdersResponse,
        totalOrdersResponse,
        lastMonthOrdersResponse,
      ] = await Promise.all([
        // 今日の注文数
        fetch(`http://localhost:8080/api/admin/orders?date=${todayStr}&per_page=1`),
        
        // 今月の売上
        fetch(`http://localhost:8080/api/admin/orders/stats/monthly-revenue?month=${currentMonth}`),
        
        // 未発送の注文数 (status=confirmed)
        fetch(`http://localhost:8080/api/admin/orders?status=confirmed&per_page=1`),
        
        // 総注文数
        fetch(`http://localhost:8080/api/admin/orders?per_page=1`),
        
        // 先月の注文数（比較用）
        fetch(`http://localhost:8080/api/admin/orders/stats/monthly-count?month=${lastMonthStr}`),
      ]);

      // レスポンスチェック
      if (!todayOrdersResponse.ok || !unshippedOrdersResponse.ok || !totalOrdersResponse.ok) {
        throw new Error('統計データの取得に失敗しました');
      }

      // データをパース
      const [
        todayOrdersData,
        monthlyRevenueData,
        unshippedOrdersData,
        totalOrdersData,
        lastMonthOrdersData,
      ] = await Promise.all([
        todayOrdersResponse.json(),
        monthlyRevenueResponse.ok ? monthlyRevenueResponse.json() : { revenue: 0 },
        unshippedOrdersResponse.json(),
        totalOrdersResponse.json(),
        lastMonthOrdersResponse.ok ? lastMonthOrdersResponse.json() : { count: 0 },
      ]);

      setStats({
        todayOrdersCount: todayOrdersData.pagination?.total || 0,
        monthlyRevenue: Number(monthlyRevenueData.revenue) || 0,
        unshippedOrdersCount: unshippedOrdersData.pagination?.total || 0,
        totalOrdersCount: totalOrdersData.pagination?.total || 0,
        totalOrdersLastMonth: lastMonthOrdersData.count || 0,
      });
    } catch (err) {
      console.error('Dashboard stats fetch error:', err);
      setError(err instanceof Error ? err.message : '予期しないエラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return {
    stats,
    loading,
    error,
    refetch: fetchStats,
  };
}
