"use client";

import { Task } from "@/types";
import { createContext, useContext, useState } from "react";

interface ModalContextType {
  isOpen: boolean;
  selectedTask: Task | null;
  openModal: (task: Task) => void;
  closeModal: () => void;
  onDelete?: () => Promise<void>;
  setOnDelete?: (callback: () => Promise<void>) => void;
  onRefresh?: () => void;
}
interface ModalProviderProps {
  children: React.ReactNode;
  onRefresh?: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children, onRefresh }: ModalProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [onDelete, setOnDelete] = useState<(() => Promise<void>) | undefined>();

  const openModal = (task: Task) => {
    setSelectedTask(task);
    setIsOpen(true);
    // Açık modal'da scroll engelle
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setIsOpen(false);
    setSelectedTask(null);
    setOnDelete(undefined);
    // Scroll'u geri aç
    document.body.style.overflow = "unset";
  };

  return (
    <ModalContext.Provider
      value={{
        isOpen,
        selectedTask,
        openModal,
        closeModal,
        onDelete,
        setOnDelete,
        onRefresh,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error("useModal must be used within ModalProvider");
  }
  return context;
}
