"use client";

import { use, useEffect, useState } from "react";
import KanbanBoard from "@/components/board/KanbanBoard";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { useSession } from "next-auth/react";
import { stat } from "fs";

interface Board {
  id: number;
  title: string;
}

export default function BoardPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const boardId = parseInt(id);
  const router = useRouter();
  const { status } = useSession();
  const [board, setBoard] = useState<Board | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);
  useEffect(() => {
    if (status === "loading" || status === "unauthenticated") return;

    const fetchBoard = async () => {
      try {
        setIsLoading(true);
        const response = await api.get(`/api/boards/${boardId}`);
        setBoard(response.data);
      } catch (error) {
        console.error(error);
        if ((error as any)?.response?.status === 401) {
          router.push("/login");
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchBoard();
  }, [boardId, router, status]);

  if (isLoading) {
    return <div className="p-8">Yükleniyor...</div>;
  }

  if (!board) {
    return <div className="p-8">Pano bulunamadı</div>;
  }

  return (
    <main className="min-h-screen bg-gray-100">
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-800">{board.title}</h1>
        </div>
      </div>
      <div className="max-w-7xl mx-auto p-8">
        <KanbanBoard boardId={boardId} />
      </div>
    </main>
  );
}
