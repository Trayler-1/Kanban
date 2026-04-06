import KanbanBoard from "@/components/board/KanbanBoard";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-gray-800">Kanban Görev Takip</h1>
      <KanbanBoard />
    </main>
  );
}
