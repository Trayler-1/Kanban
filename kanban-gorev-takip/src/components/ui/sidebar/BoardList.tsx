"use client";
import Link from "next/link";
import { memo } from "react";
import { Board } from "@/types";

interface BoardListProps {
  boards: Board[];
  isLoading: boolean;
  error: string | null;
  activeBoardId?: string;
  onClose?: () => void;
  onRetry: () => void;
  onDelete: (id: number) => void;
}

export default memo(function BoardList({
  boards,
  isLoading,
  error,
  activeBoardId,
  onClose,
  onRetry,
  onDelete,
}: BoardListProps) {
  return (
    <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-1">
      {isLoading && (
        <div className="flex items-center gap-2 px-3 py-2 text-gray-400 text-sm">
          <span className="animate-spin">⏳</span> Yükleniyor...
        </div>
      )}

      {error && (
        <div className="px-3 py-2 text-red-400 text-sm">
          {error}
          <button
            onClick={onRetry}
            className="block mt-1 text-xs underline hover:text-red-300"
          >
            Tekrar dene
          </button>
        </div>
      )}

      {!isLoading &&
        boards.map((board) => (
          <div
            key={board.id}
            className={`
              group flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors
              ${
                String(board.id) === activeBoardId
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
              }
            `}
          >
            <Link
              href={`/boards/${board.id}`}
              onClick={onClose}
              className="flex items-center gap-2 flex-1 truncate"
            >
              <span>📌</span>
              <span className="truncate">{board.title}</span>
            </Link>

            <button
              onClick={(e) => {
                e.preventDefault();
                onDelete(board.id);
              }}
              className="ml-2 hidden group-hover:block text-gray-400 hover:text-red-400 transition-colors"
              aria-label="Panoyu sil"
            >
              ✕
            </button>
          </div>
        ))}

      {!isLoading && !error && boards.length === 0 && (
        <p className="px-3 py-2 text-gray-500 text-sm">Henüz pano yok.</p>
      )}
    </nav>
  );
});
