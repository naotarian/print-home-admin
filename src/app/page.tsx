"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TodayOrders } from "@/components/dashboard/TodayOrders";
import { AdminHeader } from "@/components/layout/AdminHeader";
import { useDashboardStats } from "@/hooks/useDashboardStats";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AdminDashboard() {
  const { stats, loading, error } = useDashboardStats();

  // 総注文数の増減を計算
  const totalOrdersChange = stats.totalOrdersCount - stats.totalOrdersLastMonth;
  const totalOrdersChangePercent = stats.totalOrdersLastMonth > 0 
    ? ((totalOrdersChange / stats.totalOrdersLastMonth) * 100).toFixed(1)
    : '0';

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Stats Cards */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">今日の注文</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {loading ? '...' : `${stats.todayOrdersCount}件`}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">今月の売上</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {loading ? '...' : `¥${Number(stats.monthlyRevenue).toLocaleString()}`}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">未発送の注文</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {loading ? '...' : `${stats.unshippedOrdersCount}件`}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">総注文数</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {loading ? '...' : `${stats.totalOrdersCount.toLocaleString()}件`}
              </div>
              {!loading && stats.totalOrdersLastMonth > 0 && (
                <p className="text-xs text-muted-foreground">
                  {totalOrdersChange >= 0 ? '+' : ''}{totalOrdersChange.toLocaleString()}件 ({totalOrdersChangePercent}%) since last month
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>クイックアクション</CardTitle>
              <CardDescription>
                よく使用する機能へのショートカット
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/orders">
                <Button className="w-full justify-start" variant="outline">
                  📋 注文一覧を確認
                </Button>
              </Link>
              <Link href="/orders?status=pending">
                <Button className="w-full justify-start" variant="outline">
                  ⏳ 処理待ち注文を確認
                </Button>
              </Link>
              <Link href="/orders?status=shipped">
                <Button className="w-full justify-start" variant="outline">
                  🚚 発送済み注文を確認
                </Button>
              </Link>
            </CardContent>
          </Card>

          <TodayOrders />
        </div>
      </main>
    </div>
  );
}