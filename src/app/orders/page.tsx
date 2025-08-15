"use client";

import { Suspense } from "react";
import { AdminHeader } from "@/components/layout/AdminHeader";
import { OrdersPageContent } from "@/components/orders/OrdersPageContent";

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader />
      <Suspense fallback={
        <div className="flex items-center justify-center py-32">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-4 text-gray-600">注文データを読み込み中...</p>
          </div>
        </div>
      }>
        <OrdersPageContent />
      </Suspense>
    </div>
  );
}