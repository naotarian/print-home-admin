// app/(auth)/login/_actions.ts
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function login(email: string, password: string) {
  const API_BASE = process.env.API_URL;
  console.log(API_BASE);
  // APIトークンログイン（Sanctum Personal Access Token）
  const loginRes = await fetch(`${API_BASE}/api/admin/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ email, password }),
  });
  console.log('loginRes:', loginRes);
  if (!loginRes.ok) {
    throw new Error("ログイン失敗");
  }
  console.log(1)
  const data = (await loginRes.json()) as { token: string };
  if (!data?.token) {
    throw new Error("トークンが返却されませんでした");
  }
  // 開発環境かどうかを判定
  const isProduction = process.env.NODE_ENV === 'production';

  // Next.js 側の HttpOnly Cookie に保存（サーバーアクション/ルートで使用）
  (await cookies()).set("api_token", data.token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  console.log('Cookies set successfully');
  console.log('Token length:', data.token?.length);
  console.log('Production mode:', isProduction);

  redirect("/");
}
