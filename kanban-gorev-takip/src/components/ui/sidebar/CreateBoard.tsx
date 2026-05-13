"use client";
import { useState, memo, useCallback } from "react";

interface CreateBoardProps {
  onCreate: (title: string) => Promise<void>;
}

export default memo(function CreateBoard({ onCreate }: CreateBoardProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [title, setTitle] = useState("");

  const handleSubmit = useCallback(async () => {
    if (!title.trim()) return;
    await onCreate(title.trim());
    setTitle("");
    setIsCreating(false);
  }, [title, onCreate]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") handleSubmit();
    if (e.key === "Escape") {
      setIsCreating(false);
      setTitle("");
    }
  }

  return (
    <div className="border-t border-gray-700 p-3">
      {isCreating ? (
        <div className="space-y-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Pano adı..."
            autoFocus
            className="w-full rounded bg-gray-700 px-3 py-1.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSubmit}
              disabled={!title.trim()}
              className="flex-1 rounded bg-blue-600 px-3 py-1.5 text-xs font-semibold hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Oluştur
            </button>
            <button
              onClick={() => {
                setIsCreating(false);
                setTitle("");
              }}
              className="rounded px-3 py-1.5 text-xs text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
            >
              İptal
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsCreating(true)}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-400 hover:bg-gray-700 hover:text-white transition-colors"
        >
          <span className="text-lg leading-none">+</span>
          <span>Yeni Pano</span>
        </button>
      )}
    </div>
  );
});
