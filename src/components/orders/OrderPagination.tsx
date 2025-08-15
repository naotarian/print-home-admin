"use client";

import { Button } from "@/components/ui/button";

// ページネーション情報の型定義
export interface Pagination {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

interface OrderPaginationProps {
  pagination: Pagination;
  onPageChange: (page: number) => void;
}

export function OrderPagination({ pagination, onPageChange }: OrderPaginationProps) {
  if (pagination.last_page <= 1) {
    return null;
  }

  return (
    <div className="flex items-center justify-between px-4 py-4 border-t">
      <div className="text-sm text-muted-foreground">
        {pagination.total}件中 {((pagination.current_page - 1) * pagination.per_page) + 1}
        〜{Math.min(pagination.current_page * pagination.per_page, pagination.total)}件を表示
      </div>
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(1)}
          disabled={pagination.current_page === 1}
        >
          ≪ 最初
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(pagination.current_page - 1)}
          disabled={pagination.current_page === 1}
        >
          ‹ 前へ
        </Button>
        
        {/* ページ番号 */}
        <div className="flex items-center space-x-1">
          {Array.from({ length: Math.min(5, pagination.last_page) }, (_, i) => {
            let pageNum;
            if (pagination.last_page <= 5) {
              pageNum = i + 1;
            } else if (pagination.current_page <= 3) {
              pageNum = i + 1;
            } else if (pagination.current_page >= pagination.last_page - 2) {
              pageNum = pagination.last_page - 4 + i;
            } else {
              pageNum = pagination.current_page - 2 + i;
            }
            
            return (
              <Button
                key={pageNum}
                variant={pageNum === pagination.current_page ? "default" : "outline"}
                size="sm"
                className="w-8 h-8 p-0"
                onClick={() => onPageChange(pageNum)}
              >
                {pageNum}
              </Button>
            );
          })}
        </div>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(pagination.current_page + 1)}
          disabled={pagination.current_page === pagination.last_page}
        >
          次へ ›
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(pagination.last_page)}
          disabled={pagination.current_page === pagination.last_page}
        >
          最後 ≫
        </Button>
      </div>
    </div>
  );
}
