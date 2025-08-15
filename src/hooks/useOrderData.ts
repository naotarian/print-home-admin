"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import type { Order } from "@/components/orders/OrderTable";
import type { Pagination } from "@/components/orders/OrderPagination";

interface FilterState {
  status: string;
  customer_name: string;
  order_number: string;
  date: string;
  date_from: string;
  date_to: string;
}

export function useOrderData() {
  const searchParams = useSearchParams();
  
  const [orders, setOrders] = useState<Order[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    current_page: 1,
    last_page: 1,
    per_page: 20,
    total: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // 絞り込み条件（URLパラメータから初期化）
  const [filters, setFilters] = useState<FilterState>({
    status: searchParams.get('status') || "all",
    customer_name: searchParams.get('customer_name') || "",
    order_number: searchParams.get('order_number') || "",
    date: searchParams.get('date') || "",
    date_from: searchParams.get('date_from') || "",
    date_to: searchParams.get('date_to') || "",
  });

  const currentPage = parseInt(searchParams.get('page') || '1');

  // URLパラメータが変更された時にfiltersを更新
  useEffect(() => {
    setFilters({
      status: searchParams.get('status') || "all",
      customer_name: searchParams.get('customer_name') || "",
      order_number: searchParams.get('order_number') || "",
      date: searchParams.get('date') || "",
      date_from: searchParams.get('date_from') || "",
      date_to: searchParams.get('date_to') || "",
    });
  }, [searchParams]);

  const fetchOrders = async (page: number = 1) => {
    try {
      setLoading(true);
      
      // URLパラメータから検索条件を取得
      const params = new URLSearchParams(searchParams.toString());
      params.set('page', page.toString());

      const url = `http://localhost:8080/api/admin/orders?${params.toString()}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`API call failed: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      setOrders(data.orders || []);
      setPagination(data.pagination || {
        current_page: 1,
        last_page: 1,
        per_page: 20,
        total: 0,
      });
      setError(null);
    } catch (err) {
      console.error("注文一覧取得エラー:", err);
      setError(err instanceof Error ? err.message : "注文一覧の取得に失敗しました");
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return {
    orders,
    pagination,
    loading,
    error,
    filters,
    currentPage,
    fetchOrders,
    handleFilterChange,
  };
}
