"use client";

import { Suspense, use } from "react";
import { AdminHeader } from "@/components/layout/AdminHeader";
import { OrderDetailContent } from "@/components/orders/OrderDetailContent";

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader />
      <Suspense fallback={
        <div className="flex items-center justify-center py-32">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-4 text-gray-600">注文詳細を読み込み中...</p>
          </div>
        </div>
      }>
        <OrderDetailContent orderId={id} />
      </Suspense>
    </div>
  );
}
