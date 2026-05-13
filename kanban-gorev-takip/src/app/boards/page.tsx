"use client";

import { useState, useEffect } from "react";
import api from "@/lib/api";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { stat } from "fs";

export interface Board {
  id: number;
  title: string;
  userId: number;
  createdAt?: string;
}

export default function BoardsPage() {
  const [boards, setBoards] = useState<Board[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const { status } = useSession();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }

    const fetchBoard = async () => {
      if (status === "loading") return;

      try {
        setIsLoading(true);
        const response = await api.get("/api/boards");
        setBoards(response.data);
      } catch (error) {
        console.log(error);
        if ((error as any)?.response?.status === 401) {
          signOut({ callbackUrl: "/login" });
        }
      } finally {
        setIsLoading(false);
      }
    };
    fetchBoard();
  }, [router, status]);

  function handleLogout() {
    signOut({ callbackUrl: "/login" });
  }

  if (isLoading || status === "loading") {
    return <div className="p-8">Yükleniyor...</div>;
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Panolarım</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition text-sm font-medium"
        >
          Çıkış Yap
        </button>
      </div>
      <div className="flex gap-4 flex-wrap">
        {boards.map((board) => (
          <Link href={`/boards/${board.id}`} key={board.id}>
            <div className="bg-white rounded-xl p-6 shadow-md cursor-pointer hover:shadow-lg w-64">
              <h2 className="font-semibold text-gray-700">{board.title}</h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
