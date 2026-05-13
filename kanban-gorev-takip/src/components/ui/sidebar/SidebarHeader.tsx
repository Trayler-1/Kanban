"use client";
import Link from "next/link";

interface SidebarHeaderProps {
  onClose?: () => void;
}

export default function SidebarHeader({ onClose }: SidebarHeaderProps) {
  return (
    <div className="flex items-center justify-between px-4 py-5 border-b border-gray-700">
      <Link
        href="/boards"
        className="text-xl font-bold hover:text-blue-400 transition-colors"
      >
        📋 Kanban
      </Link>

      {onClose && (
        <button
          onClick={onClose}
          className="rounded p-1 hover:bg-gray-700 transition-colors lg:hidden"
          aria-label="Sidebar'ı kapat"
        >
          ✕
        </button>
      )}
    </div>
  );
}
