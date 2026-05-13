"use client";

import { useState, memo, useCallback } from "react";
import { Column as ColumnType } from "@/types";
import GorevKarti from "./GorevKarti";
import { useDroppable } from "@dnd-kit/core";
import api from "@/lib/api";

interface Props {
  sutun: ColumnType;
  onRefresh?: () => void;
  activeTaskId?: number | null;
}

export default memo(function Sutun({ sutun, onRefresh, activeTaskId }: Props) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("low");
  const [isLoading, setIsLoading] = useState(false);

  const { setNodeRef, isOver } = useDroppable({
    id: sutun.id,
  });

  const handleAddTask = useCallback(async () => {
    if (!title.trim()) return;

    try {
      setIsLoading(true);
      await api.post("/api/tasks", {
        title,
        description,
        priority,
        columnId: sutun.id,
      });

      setTitle("");
      setDescription("");
      setPriority("low");
      setIsFormOpen(false);

      onRefresh?.();
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }, [title, description, priority, sutun.id, onRefresh]);

  return (
    <div
      ref={setNodeRef}
      className={`bg-gray-200 rounded-xl p-3 w-full md:w-72 shrink-0 ${
        isOver ? "bg-gray-300" : ""
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold text-gray-700 text-sm">{sutun.title}</h2>
        <span className="bg-gray-400 text-white text-xs rounded-full px-2 py-0.5">
          {sutun.tasks?.length ?? 0}
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {sutun.tasks
          ?.filter((task) => task.id !== activeTaskId)
          .map((task) => (
            <GorevKarti key={task.id} gorev={task} onDelete={onRefresh} />
          ))}
      </div>

      {!isFormOpen ? (
        <button
          onClick={() => setIsFormOpen(true)}
          className="w-full mt-3 p-2 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 transition"
        >
          + Görev Ekle
        </button>
      ) : (
        <div className="mt-3 p-3 bg-white rounded border border-gray-300">
          <input
            type="text"
            placeholder="Görev başlığı..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded text-sm mb-2"
          />
          <textarea
            placeholder="Açıklama (opsiyonel)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded text-sm mb-2 resize-none"
            rows={2}
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded text-sm mb-2"
          >
            <option value="low">Düşük</option>
            <option value="medium">Orta</option>
            <option value="high">Yüksek</option>
          </select>

          <div className="flex gap-2">
            <button
              onClick={handleAddTask}
              disabled={isLoading || !title.trim()}
              className="flex-1 p-2 bg-green-500 text-white text-xs rounded hover:bg-green-600 disabled:bg-gray-400 transition font-medium"
            >
              {isLoading ? "Ekleniyor..." : "Ekle"}
            </button>
            <button
              onClick={() => setIsFormOpen(false)}
              className="flex-1 p-2 bg-gray-400 text-white text-xs rounded hover:bg-gray-500 transition font-medium"
            >
              İptal
            </button>
          </div>
        </div>
      )}
    </div>
  );
});
