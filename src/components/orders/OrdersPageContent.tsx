"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

import { OrderFilters } from "./OrderFilters";
import { OrderTable, type Order } from "./OrderTable";
import { OrderPagination } from "./OrderPagination";
import { useOrderData } from "@/hooks/useOrderData";

export function OrdersPageContent() {
  const router = useRouter();
  const {
    orders,
    pagination,
    loading,
    error,
    filters,
    currentPage,
    fetchOrders,
    handleFilterChange,
  } = useOrderData();

  useEffect(() => {
    fetchOrders(currentPage);
  }, [currentPage]);

  const handleSearch = () => {
    // URLパラメータを更新して検索実行
    const params = new URLSearchParams();
    
    if (filters.status && filters.status !== "all") {
      params.set("status", filters.status);
    }
    if (filters.customer_name.trim()) {
      params.set("customer_name", filters.customer_name.trim());
    }
    if (filters.order_number.trim()) {
      params.set("order_number", filters.order_number.trim());
    }
    if (filters.date_from) {
      params.set("date_from", filters.date_from);
    }
    if (filters.date_to) {
      params.set("date_to", filters.date_to);
    }
    
    // ページを1にリセット
    params.set("page", "1");
    
    router.push(`/orders?${params.toString()}`);
  };

  const clearFilters = () => {
    router.push('/orders');
  };

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(window.location.search);
    params.set('page', page.toString());
    router.push(`/orders?${params.toString()}`);
  };

  const handleShippingProcess = async (order: Order) => {
    try {
      // ステータスを'processing'に更新
      const response = await fetch(`http://localhost:8080/api/admin/orders/${order.id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: 'processing'
        }),
      });

      if (!response.ok) {
        throw new Error(`発送処理の更新に失敗しました: ${response.status}`);
      }

      // 成功したら注文一覧を再取得
      await fetchOrders(currentPage);
      
      // 成功メッセージ（今後はtoastなどで表示）
      alert(`注文 ${order.order_number} を発送処理中に変更しました`);
      
    } catch (error) {
      console.error('発送処理エラー:', error);
      alert('発送処理の更新に失敗しました');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost">← ダッシュボード</Button>
              </Link>
              <h1 className="text-xl font-semibold text-gray-900">注文一覧</h1>
            </div>
            <Button onClick={() => fetchOrders(currentPage)}>
              🔄 更新
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 絞り込み検索エリア */}
        <OrderFilters
          filters={filters}
          totalCount={pagination.total}
          onFilterChange={handleFilterChange}
          onSearch={handleSearch}
          onClearFilters={clearFilters}
        />

        <Card>
          <CardHeader>
            <CardTitle>注文管理</CardTitle>
            <CardDescription>
              Print Homeの注文状況を管理します
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8">
                <p>注文データを読み込み中...</p>
              </div>
            ) : error ? (
              <div className="text-center py-8">
                <p className="text-red-600">エラー: {error}</p>
                <Button onClick={() => fetchOrders(currentPage)} className="mt-4">
                  再試行
                </Button>
              </div>
            ) : (
              <>
                <OrderTable 
                  orders={orders} 
                  onShippingProcess={handleShippingProcess}
                />
                <OrderPagination 
                  pagination={pagination}
                  onPageChange={handlePageChange}
                />
              </>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
