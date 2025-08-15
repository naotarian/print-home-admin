"use client";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import { LogOut, User } from "lucide-react";

export function AdminHeader() {
  const { user, loading: authLoading, logout } = useAuth();

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/">
            <h1 className="text-xl font-semibold text-gray-900 hover:text-gray-700 cursor-pointer">
              Print Home 管理画面
            </h1>
          </Link>
          <div className="flex items-center space-x-4">
            <nav className="space-x-4">
              <Link href="/orders">
                <Button variant="ghost">注文一覧</Button>
              </Link>
              <Link href="/settings">
                <Button variant="ghost">設定</Button>
              </Link>
            </nav>
            
            {/* 認証状態表示 */}
            {authLoading ? (
              <div className="w-8 h-8 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin"></div>
            ) : user ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <User className="w-4 h-4" />
                  <span>{user.email}</span>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={logout}
                  className="flex items-center space-x-1"
                >
                  <LogOut className="w-4 h-4" />
                  <span>ログアウト</span>
                </Button>
              </div>
            ) : (
              <Link href="/auth/login">
                <Button variant="default" size="sm">
                  ログイン
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
