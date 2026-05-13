"use client";

import { Task } from "@/types";
import { useDraggable } from "@dnd-kit/core";
import { useModal } from "@/contexts/ModalContext";
import { memo, useCallback } from "react";

interface Props {
  gorev: Task;
  onDelete?: (() => Promise<void>) | undefined;
}

const priorityColor = {
  low: "bg-green-100 text-green-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-red-100 text-red-800",
};

export default memo(function GorevKarti({ gorev, onDelete }: Props) {
  const { openModal, setOnDelete } = useModal();
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: gorev.id,
  });
  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  const handleEditClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (setOnDelete && typeof onDelete === "function") {
        setOnDelete(onDelete);
      }
      openModal(gorev);
    },
    [gorev, openModal, setOnDelete, onDelete],
  );

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={style}
      className="bg-white rounded-lg p-3 shadow-sm border border-gray-200 hover:shadow-md transition-shadow group relative cursor-grab active:cursor-grabbing"
    >
      {/* Edit Button */}
      <button
        onClick={handleEditClick}
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute top-2 right-2 p-1 hover:bg-gray-100 rounded transition text-gray-600 hover:text-gray-900 z-10"
        title="Düzenle"
      >
        ✎
      </button>

      {/* Task Title */}
      <p className="font-medium text-gray-800 text-sm pr-6">{gorev.title}</p>
      {gorev.description && (
        <p className="text-gray-500 text-xs mt-1">{gorev.description}</p>
      )}
      <span
        className={`inline-block text-xs px-2 py-0.5 rounded-full mt-2 font-medium ${priorityColor[gorev.priority]}`}
      >
        {gorev.priority}
      </span>
    </div>
  );
});
