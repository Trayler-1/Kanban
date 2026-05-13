"use client";
import { useState, useEffect } from "react";
import api from "@/lib/api";
import { Board } from "@/types";
import { useRouter } from "next/navigation";
import SidebarHeader from "./SidebarHeader";
import BoardList from "./BoardList";
import CreateBoard from "./CreateBoard";

interface BoardResponse {
  id: string;
  title: string;
  createdAt: string;
}

interface SidebarProps {
  activeBoardId?: string;
  onClose?: () => void;
}

export default function Sidebar({ activeBoardId, onClose }: SidebarProps) {
  const [boards, setBoards] = useState<Board[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    fetchBoards();
  }, []);

  async function fetchBoards() {
    try {
      setIsLoading(true);
      setError(null);
      const response = await api.get("/api/boards");
      const boardsWithNumberId = response.data.map(
        (board: BoardResponse) =>
          ({
            ...board,
            id: parseInt(board.id, 10),
          }) as Board,
      );
      setBoards(boardsWithNumberId);
    } catch (error) {
      setError("Panolar Yüklenemedi");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleCreateBoard(title: string) {
    try {
      const response = await api.post("/api/boards", { title });
      const createdBoard: Board = {
        ...response.data,
        id: parseInt(response.data.id, 10),
      };
      setBoards((prev) => [...prev, createdBoard]);
      router.push(`/boards/${createdBoard.id}`);
    } catch (error: any) {
      const message =
        error?.response?.data?.hata || error?.message || "Pano Oluşturulamadı";
      setError(message);
      console.error("Pano Oluşturulamadı", error);

      // 3 saniye sonra error'u temizle
      setTimeout(() => setError(null), 3000);
    }
  }
  async function handleDelete(id: number) {
    try {
      await api.delete(`/api/boards/${id}`);
      setBoards((prev) => prev.filter((board) => board.id !== id));
    } catch (error) {
      console.error("Pano silinemedi", error);
    }
  }
  return (
    <aside className="flex h-full w-64 flex-col bg-gray-900 text-white">
      <SidebarHeader onClose={onClose} />
      <BoardList
        boards={boards}
        isLoading={isLoading}
        error={error}
        activeBoardId={activeBoardId}
        onClose={onClose}
        onRetry={fetchBoards}
        onDelete={handleDelete}
      />
      <CreateBoard onCreate={handleCreateBoard} />
    </aside>
  );
}
