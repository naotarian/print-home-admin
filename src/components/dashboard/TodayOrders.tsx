"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useTodayOrders } from "@/hooks/useTodayOrders";
import Link from "next/link";
import { useRouter } from "next/navigation";



export function TodayOrders() {
  const router = useRouter();
  const { orders, loading, error } = useTodayOrders();

  const handleViewAllToday = () => {
    const today = new Date().toISOString().split('T')[0];
    router.push(`/orders?date=${today}`);
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>本日の注文</CardTitle>
          <CardDescription>
            今日受注した注文（最大5件）
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-900"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>本日の注文</CardTitle>
          <CardDescription>
            今日受注した注文（最大5件）
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center text-red-600 py-4">
            <p className="text-sm">{error}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>本日の注文</CardTitle>
        <CardDescription>
          今日受注した注文（最大5件）
        </CardDescription>
      </CardHeader>
      <CardContent>
        {orders.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <p className="text-sm">本日の注文はまだありません</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 font-medium text-gray-600">注文番号</th>
                    <th className="text-left py-2 font-medium text-gray-600">氏名</th>
                    <th className="text-left py-2 font-medium text-gray-600">注文日時</th>
                    <th className="text-right py-2 font-medium text-gray-600">金額</th>
                    <th className="text-center py-2 font-medium text-gray-600">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b hover:bg-gray-50">
                      <td className="py-2">
                        <span className="text-blue-600 font-medium">
                          {order.order_number}
                        </span>
                      </td>
                      <td className="py-2">
                        <span className="text-gray-900">
                          {order.customer_name}
                        </span>
                      </td>
                      <td className="py-2">
                        <span className="text-gray-600">
                          {new Date(order.created_at).toLocaleDateString('ja-JP', {
                            month: '2-digit',
                            day: '2-digit',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </td>
                      <td className="py-2 text-right">
                        <span className="font-medium text-gray-900">
                          ¥{order.total_amount.toLocaleString()}
                        </span>
                      </td>
                      <td className="py-2 text-center">
                        <Link href={`/orders/${order.id}`}>
                          <Button variant="outline" size="sm">
                            詳細
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="pt-4">
              <Button 
                onClick={handleViewAllToday}
                variant="outline" 
                className="w-full"
              >
                本日の注文一覧へ
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
