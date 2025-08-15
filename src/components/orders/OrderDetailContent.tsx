"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Link from "next/link";

import { useOrderDetail } from "@/hooks/useOrderDetail";

interface OrderDetailContentProps {
  orderId: string;
}

// ステータスのバッジ色を取得
function getStatusBadgeVariant(status: string): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "confirmed":
      return "default";
    case "processing":
      return "secondary";
    case "shipped":
      return "outline";
    case "delivered":
      return "default";
    case "returned":
      return "destructive";
    default:
      return "secondary";
  }
}

// ステータスの日本語表示
function getStatusText(status: string): string {
  switch (status) {
    case "confirmed":
      return "注文確定";
    case "processing":
      return "処理中";
    case "shipped":
      return "発送済み";
    case "delivered":
      return "配達完了";
    case "returned":
      return "不在返送";
    default:
      return status;
  }
}

export function OrderDetailContent({ orderId }: OrderDetailContentProps) {
  const router = useRouter();
  const { order, loading, error, updateOrderStatus } = useOrderDetail(orderId);
  console.log(order);
  const [updating, setUpdating] = useState(false);

  const handleStatusUpdate = async (newStatus: string) => {
    try {
      setUpdating(true);
      await updateOrderStatus(newStatus);
      alert(`ステータスを「${getStatusText(newStatus)}」に更新しました`);
    } catch (error) {
      alert('ステータスの更新に失敗しました');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-gray-600">注文詳細を読み込み中...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg">{error || "注文が見つかりません"}</p>
          <Link href="/orders">
            <Button className="mt-4">注文一覧に戻る</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/orders">
                <Button variant="ghost">← 注文一覧</Button>
              </Link>
              <h1 className="text-xl font-semibold text-gray-900">
                注文詳細: {order.order_number}
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant={getStatusBadgeVariant(order.status)} className="text-sm">
                {getStatusText(order.status)}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Order Info & Images */}
          <div className="lg:col-span-2 space-y-6">
            {/* 注文情報 */}
            <Card>
              <CardHeader>
                <CardTitle>注文情報</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-600">注文番号:</span>
                    <p className="mt-1">{order.order_number}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">注文日時:</span>
                    <p className="mt-1">
                      {new Date(order.created_at).toLocaleDateString("ja-JP", {
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">画像枚数:</span>
                    <p className="mt-1">{order.image_count}枚</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">ステータス:</span>
                    <p className="mt-1">
                      <Badge variant={getStatusBadgeVariant(order.status)}>
                        {getStatusText(order.status)}
                      </Badge>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* アップロード画像 */}
            <Card>
              <CardHeader>
                <CardTitle>アップロード画像 ({order.image_count}枚)</CardTitle>
              </CardHeader>
              <CardContent>
                {order.images && order.images.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {order.images.map((image) => (
                      <div key={image.id} className="relative group">
                        <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                          <img
                            src={image.url}
                            alt={image.original_filename}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <div className="mt-2 text-xs text-gray-600 truncate">
                          {image.original_filename}
                        </div>
                        <div className="text-xs text-gray-500">
                          {(image.file_size / 1024 / 1024).toFixed(1)}MB
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">画像がありません</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Customer Info & Actions */}
          <div className="space-y-6">
            {/* ステータス変更 */}
            <Card>
              <CardHeader>
                <CardTitle>ステータス変更</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Select
                  value={order.status}
                  onValueChange={handleStatusUpdate}
                  disabled={updating}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="confirmed">⏳ 注文確定</SelectItem>
                    <SelectItem value="processing">📦 処理中</SelectItem>
                    <SelectItem value="shipped">🚚 発送済み</SelectItem>
                    <SelectItem value="delivered">✅ 配達完了</SelectItem>
                    <SelectItem value="returned">📮 不在返送</SelectItem>
                  </SelectContent>
                </Select>
                {updating && (
                  <p className="text-sm text-gray-500">更新中...</p>
                )}
              </CardContent>
            </Card>

            {/* お客様情報 */}
            <Card>
              <CardHeader>
                <CardTitle>お客様情報</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <span className="font-medium text-gray-600">お名前:</span>
                  <p className="mt-1">{order.customer_name}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-600">メールアドレス:</span>
                  <p className="mt-1">{order.customer_email}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-600">電話番号:</span>
                  <p className="mt-1">{order.customer_phone}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-600">郵便番号:</span>
                  <p className="mt-1">
                    〒{order.postal_code}
                  </p>
                </div>
                <div>
                  <span className="font-medium text-gray-600">住所:</span>
                  <p className="mt-1">
                    {order.customer_full_address}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* 配送先情報 */}
            <Card>
              <CardHeader>
                <CardTitle>配送先情報</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <span className="font-medium text-gray-600">配送方法:</span>
                  <p className="mt-1">{order.use_same_address ? 'お客様住所と同じ' : '別の住所に配送'}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-600">郵便番号:</span>
                  <p className="mt-1">
                    〒{order.effective_shipping_postal_code}
                  </p>
                </div>
                <div>
                  <span className="font-medium text-gray-600">住所:</span>
                  <p className="mt-1">
                    {order.shipping_full_address}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* 料金情報 */}
            <Card>
              <CardHeader>
                <CardTitle>料金情報</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>写真プリント({order.image_count}枚)</span>
                  <span>¥{order.item_amount_inc_tax?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>配送料</span>
                  <span>¥{order.shipping_amount_inc_tax?.toLocaleString()}</span>
                </div>
                <hr />
                <div className="flex justify-between font-medium text-base">
                  <span>合計（税込）</span>
                  <span>¥{order.total_amount?.toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
