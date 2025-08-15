"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";

interface FilterState {
  status: string;
  customer_name: string;
  order_number: string;
  date: string;
  date_from: string;
  date_to: string;
}

interface OrderFiltersProps {
  filters: FilterState;
  totalCount: number;
  onFilterChange: (key: string, value: string) => void;
  onSearch: () => void;
  onClearFilters: () => void;
}

export function OrderFilters({
  filters,
  totalCount,
  onFilterChange,
  onSearch,
  onClearFilters,
}: OrderFiltersProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-lg">🔍 注文検索・絞り込み</CardTitle>
        <CardDescription>
          ステータスや日付で注文を絞り込んで表示できます
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* ステータス絞り込み */}
          <div className="space-y-2">
            <label className="text-sm font-medium">ステータス</label>
            <Select
              value={filters.status}
              onValueChange={(value) => onFilterChange("status", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="ステータスを選択" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">🔄 すべて</SelectItem>
                <SelectItem value="confirmed">⏳ 注文確定（発送待ち）</SelectItem>
                <SelectItem value="processing">📦 処理中</SelectItem>
                <SelectItem value="shipped">🚚 発送済み</SelectItem>
                <SelectItem value="delivered">✅ 配達完了</SelectItem>
                <SelectItem value="returned">📮 不在返送</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* お客様名検索 */}
          <div className="space-y-2">
            <label className="text-sm font-medium">お客様名</label>
            <Input
              placeholder="田中太郎"
              value={filters.customer_name}
              onChange={(e) => onFilterChange("customer_name", e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          {/* 注文番号検索 */}
          <div className="space-y-2">
            <label className="text-sm font-medium">注文番号</label>
            <Input
              placeholder="ORD-001"
              value={filters.order_number}
              onChange={(e) => onFilterChange("order_number", e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          {/* 特定日検索 */}
          <div className="space-y-2">
            <label className="text-sm font-medium">特定日</label>
            <Input
              type="date"
              value={filters.date}
              onChange={(e) => onFilterChange("date", e.target.value)}
            />
          </div>

          {/* 日付範囲（開始） */}
          <div className="space-y-2">
            <label className="text-sm font-medium">注文日（開始）</label>
            <Input
              type="date"
              value={filters.date_from}
              onChange={(e) => onFilterChange("date_from", e.target.value)}
            />
          </div>

          {/* 日付範囲（終了） */}
          <div className="space-y-2">
            <label className="text-sm font-medium">注文日（終了）</label>
            <Input
              type="date"
              value={filters.date_to}
              onChange={(e) => onFilterChange("date_to", e.target.value)}
            />
          </div>
        </div>

        {/* アクションボタン */}
        <div className="flex items-center gap-4 mt-6">
          <Button onClick={onSearch} className="bg-blue-600 hover:bg-blue-700">
            🔍 検索実行
          </Button>
          <Button onClick={onClearFilters} variant="outline">
            🗑️ 条件クリア
          </Button>
          <div className="text-sm text-muted-foreground">
            {totalCount}件の注文が見つかりました
            {filters.status === "confirmed" && (
              <span className="ml-2 text-orange-600 font-medium">
                ⚠️ 発送待ちの注文を表示中
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
