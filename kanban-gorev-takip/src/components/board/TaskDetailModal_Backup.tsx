"use client";

import { useState, useEffect } from "react";
import { useModal } from "@/contexts/ModalContext";
import { Priority } from "@/types";
import api from "@/lib/api";

const priorityColor = {
  low: "bg-green-100 text-green-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-red-100 text-red-800",
};

const priorityLabel = {
  low: "Düşük",
  medium: "Orta",
  high: "Yüksek",
};

// PLAN B: React Hook Form yerine NATIVE FORM STATE
// Daha basit, sorunsuz, ve hızlı

export function TaskDetailModal() {
  const { isOpen, selectedTask, closeModal } = useModal();

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("low");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Görev seçildiğinde formu doldur
  useEffect(() => {
    if (selectedTask) {
      setTitle(selectedTask.title);
      setDescription(selectedTask.description || "");
      setPriority(selectedTask.priority);
      setErrors({});
    }
  }, [selectedTask]);

  // Validasyon
  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!title.trim()) {
      newErrors.title = "Başlık zorunludur";
    } else if (title.trim().length < 3) {
      newErrors.title = "En az 3 karakter";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Kaydet
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate() || !selectedTask) return;

    try {
      setIsLoading(true);
      await api.patch(`/api/tasks/${selectedTask.id}`, {
        title: title.trim(),
        description: description.trim(),
        priority,
      });
      closeModal();
    } catch (error) {
      console.error("Güncelleme başarısız:", error);
      setErrors({ submit: "Güncelleme başarısız" });
    } finally {
      setIsLoading(false);
    }
  };

  // Sil
  const handleDelete = async () => {
    if (!selectedTask) return;
    if (!confirm("Bu görevi silmek istediğinizden emin misiniz?")) return;

    try {
      setIsLoading(true);
      await api.delete(`/api/tasks/${selectedTask.id}`);
      closeModal();
    } catch (error) {
      console.error("Silme başarısız:", error);
      setErrors({ submit: "Silme başarısız" });
    } finally {
      setIsLoading(false);
    }
  };

  // Escape tuşu
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, closeModal]);

  if (!isOpen || !selectedTask) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={closeModal}
      />

      {/* Modal */}
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-xl z-50 w-full max-w-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-1">Görevi Düzenle</h2>
        <p className="text-xs text-gray-500 mb-4">Görev #{selectedTask.id}</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Başlık
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isLoading}
            />
            {errors.title && (
              <p className="text-xs text-red-500 mt-1">{errors.title}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Açıklama
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none disabled:bg-gray-50"
              disabled={isLoading}
              placeholder="Açıklama giriniz..."
            />
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Öncelik
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
              disabled={isLoading}
            >
              <option value="low">Düşük</option>
              <option value="medium">Orta</option>
              <option value="high">Yüksek</option>
            </select>
            <div
              className={`inline-block text-xs px-2 py-1 rounded-full mt-2 font-medium ${priorityColor[priority]}`}
            >
              {priorityLabel[priority]}
            </div>
          </div>

          {/* Errors */}
          {errors.submit && (
            <div className="p-2 bg-red-100 border border-red-300 rounded text-xs text-red-700">
              {errors.submit}
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-2 pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 p-2 bg-blue-500 text-white rounded font-medium hover:bg-blue-600 disabled:bg-gray-400 transition text-sm"
            >
              {isLoading ? "Kaydediliyor..." : "Kaydet"}
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={isLoading}
              className="flex-1 p-2 bg-red-500 text-white rounded font-medium hover:bg-red-600 disabled:bg-gray-400 transition text-sm"
            >
              {isLoading ? "Siliniyor..." : "Sil"}
            </button>
            <button
              type="button"
              onClick={closeModal}
              className="flex-1 p-2 bg-gray-400 text-white rounded font-medium hover:bg-gray-500 transition text-sm"
            >
              Kapat
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
