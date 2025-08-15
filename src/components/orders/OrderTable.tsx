"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

// 注文データの型定義
export interface Order {
  id: string;
  order_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  status: string;
  image_count: number;
  item_amount_ex_tax: number;
  item_tax_amount: number;
  item_amount_inc_tax: number;
  item_tax_rate: number;
  shipping_amount_ex_tax: number;
  shipping_tax_amount: number;
  shipping_amount_inc_tax: number;
  shipping_tax_rate: number;
  total_amount_inc_tax: number;
  total_amount: number;
  created_at: string;
  confirmed_at: string;
}

interface OrderTableProps {
  orders: Order[];
  onShippingProcess?: (order: Order) => void;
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

export function OrderTable({ orders, onShippingProcess }: OrderTableProps) {
  if (orders.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">注文がありません</p>
      </div>
    );
  }
console.log(orders);
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>注文番号</TableHead>
            <TableHead>お客様名</TableHead>
            <TableHead>ステータス</TableHead>
            <TableHead>画像枚数</TableHead>
            <TableHead>金額</TableHead>
            <TableHead>注文日時</TableHead>
            <TableHead>操作</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow 
              key={order.id}
            >
              <TableCell className="font-medium">
                {order.order_number}
              </TableCell>
              <TableCell>
                <div>
                  <div className="font-medium">{order.customer_name}</div>
                  <div className="text-sm text-gray-500">{order.customer_email}</div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant={getStatusBadgeVariant(order.status)}>
                  {getStatusText(order.status)}
                </Badge>
                {order.status === 'confirmed' && (
                  <div className="text-xs text-orange-600 mt-1 font-medium">
                    ⚠️ 発送対応が必要です
                  </div>
                )}
              </TableCell>
              <TableCell>{order.image_count}枚</TableCell>
              <TableCell>
                <div>
                  <div className="font-medium">
                    {order.total_amount ? 
                      `¥${order.total_amount.toLocaleString()}` : 
                      '¥0'
                    }
                  </div>
                  {order.item_amount_inc_tax && order.shipping_amount_inc_tax && (
                    <div className="text-xs text-gray-500">
                      写真¥{order.item_amount_inc_tax.toLocaleString()} + 送料¥{order.shipping_amount_inc_tax.toLocaleString()}
                    </div>
                  )}
                </div>
              </TableCell>
              <TableCell>
                {new Date(order.created_at).toLocaleDateString("ja-JP", {
                  year: "numeric",
                  month: "2-digit",
                  day: "2-digit",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Link href={`/orders/${order.id}`}>
                    <Button variant="outline" size="sm">
                      詳細
                    </Button>
                  </Link>
                  <Button 
                    size="sm"
                    variant={order.status === 'confirmed' ? 'default' : 'outline'}
                    disabled={order.status !== 'confirmed'}
                    className={order.status === 'confirmed' ? 'bg-orange-600 hover:bg-orange-700' : ''}
                    onClick={() => {
                      if (order.status === 'confirmed' && onShippingProcess) {
                        onShippingProcess(order);
                      }
                    }}
                  >
                    発送処理
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
