"use server";

import { cookies } from "next/headers";

export interface User {
  id: string;
  email: string;
  name?: string;
}

export async function checkAuth(): Promise<{ user: User | null; error?: string }> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("api_token")?.value;
    
    if (!token) {
      return { user: null };
    }

    const API_BASE = process.env.API_URL;
    const response = await fetch(`${API_BASE}/api/admin/only`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      // トークンが無効な場合はクッキーを削除
      cookieStore.delete("api_token");
      return { user: null };
    }

    const userData = await response.json();
    return { user: userData };
  } catch (error) {
    console.error('Auth check failed:', error);
    return { user: null, error: 'Authentication check failed' };
  }
}

export async function logout(): Promise<{ success: boolean }> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("api_token")?.value;
    
    if (token) {
      const API_BASE = process.env.API_URL;
      await fetch(`${API_BASE}/api/admin/logout`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });
    }
    
    // クッキーを削除
    cookieStore.delete("api_token");
    
    return { success: true };
  } catch (error) {
    console.error('Logout failed:', error);
    // エラーが発生してもクッキーは削除する
    const cookieStore = await cookies();
    cookieStore.delete("api_token");
    return { success: false };
  }
}
