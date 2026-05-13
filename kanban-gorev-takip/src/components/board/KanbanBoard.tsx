"use client";

import { Column, Task } from "@/types";
import Sutun from "./Sutun";
import { ModalProvider } from "@/contexts/ModalContext";
import { useState, useEffect, useCallback, Suspense, lazy } from "react";
import api from "@/lib/api";
import {
  DndContext,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
} from "@dnd-kit/core";

const TaskDetailModal = lazy(() =>
  import("./TaskDetailModal").then((mod) => ({ default: mod.TaskDetailModal })),
);

interface Props {
  boardId: number;
}

const priorityColor = {
  low: "bg-green-100 text-green-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-red-100 text-red-800",
};

export default function KanbanBoard({ boardId }: Props) {
  const [sutunlar, setSutunlar] = useState<Column[]>([]);
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const fetchColumns = useCallback(async () => {
    try {
      const response = await api.get(`/api/columns?boardId=${boardId}`);
      setSutunlar(response.data);
    } catch (error) {
      console.log(error);
    }
  }, [boardId]);

  useEffect(() => {
    (async () => {
      await fetchColumns();
    })();
  }, [fetchColumns]);

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;

    // Sürüklenen görevi bul
    for (const sutun of sutunlar) {
      const task = sutun.tasks.find((t) => t.id === active.id);
      if (task) {
        setActiveTask(task);
        break;
      }
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    // Sürüklenen görevi bul
    let draggedTask = null;
    for (const sutun of sutunlar) {
      const task = sutun.tasks.find((t) => t.id === active.id);
      if (task) {
        draggedTask = task;
        break;
      }
    }

    if (!draggedTask) return;

    try {
      // API'ye gönder
      await api.patch(`/api/tasks/${active.id}/move`, {
        columnId: over.id,
      });

      // Optimistic update: görev sütünlar arasında taşı
      setSutunlar((prev) =>
        prev
          .map((sutun) => ({
            ...sutun,
            tasks: sutun.tasks.filter((task) => task.id !== active.id),
          }))
          .map((sutun) =>
            sutun.id === over.id
              ? { ...sutun, tasks: [...sutun.tasks, draggedTask] }
              : sutun,
          ),
      );
    } catch (error) {
      console.log(error);
      // Hata durumunda backend'den yeniden çek
      const response = await api.get(`/api/columns?boardId=${boardId}`);
      setSutunlar(response.data);
    }
  };
  return (
    <ModalProvider onRefresh={fetchColumns}>
      <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4 flex-col md:flex-row">
          {sutunlar.map((sutun) => (
            <Sutun
              key={sutun.id}
              sutun={sutun}
              onRefresh={fetchColumns}
              activeTaskId={activeTask?.id ?? null}
            />
          ))}
        </div>
        <DragOverlay>
          {activeTask && (
            <div className="bg-white rounded-lg p-3 shadow-lg border border-gray-200 w-80 opacity-100">
              <p className="font-medium text-gray-800 text-sm">
                {activeTask.title}
              </p>
              {activeTask.description && (
                <p className="text-gray-500 text-xs mt-1">
                  {activeTask.description}
                </p>
              )}
              <span
                className={`inline-block text-xs px-2 py-0.5 rounded-full mt-2 font-medium ${priorityColor[activeTask.priority]}`}
              >
                {activeTask.priority}
              </span>
            </div>
          )}
        </DragOverlay>
      </DndContext>
      <Suspense fallback={null}>
        <TaskDetailModal />
      </Suspense>
    </ModalProvider>
  );
}
