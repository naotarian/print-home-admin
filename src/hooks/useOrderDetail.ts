"use client";

import { useState, useEffect } from "react";
import type { Order } from "@/components/orders/OrderTable";

interface OrderDetailImage {
  id: string;
  original_filename: string;
  stored_filename: string;
  file_size: number;
  mime_type: string;
  url: string;
  created_at: string;
}

export interface OrderDetail extends Order {
  postal_code: string;
  prefecture: string;
  city: string;
  address_line1: string;
  address_line2?: string;
  customer_full_address: string;
  use_same_address: boolean;
  delivery_postal_code?: string;
  delivery_prefecture?: string;
  delivery_city?: string;
  delivery_address_line1?: string;
  delivery_address_line2?: string;
  effective_shipping_postal_code: string;
  effective_shipping_prefecture: string;
  shipping_full_address: string;
  images?: OrderDetailImage[];
}

export function useOrderDetail(orderId: string) {
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrderDetail = async () => {
    try {
      setLoading(true);
      const API_URL = process.env.NEXT_PUBLIC_API_CLIENT_URL;
      console.log('API_URL:', API_URL);
      const url = `${API_URL}/api/admin/orders/${orderId}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`API call failed: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      setOrder(data.order || null);
      setError(null);
    } catch (err) {
      console.error("注文詳細取得エラー:", err);
      setError(err instanceof Error ? err.message : "注文詳細の取得に失敗しました");
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (status: string) => {
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_CLIENT_URL;
      const url = `${API_URL}/api/admin/orders/${orderId}/status`;
      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error(`ステータス更新に失敗しました: ${response.status}`);
      }

      // 成功したら注文詳細を再取得
      await fetchOrderDetail();
      
      return true;
    } catch (error) {
      console.error('ステータス更新エラー:', error);
      throw error;
    }
  };

  useEffect(() => {
    if (orderId) {
      fetchOrderDetail();
    }
  }, [orderId]);

  return {
    order,
    loading,
    error,
    fetchOrderDetail,
    updateOrderStatus,
  };
}
