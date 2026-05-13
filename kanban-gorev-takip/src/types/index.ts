export type Priority = "low" | "medium" | "high";

export interface Task {
  id: number;
  title: string;
  description?: string;
  priority: Priority;
  columnId: number;
  createdAt?: string;
}

export interface Column {
  id: number;
  title: string;
  tasks: Task[];
}
export interface Board {
  id: number;
  title: string;
  createdAt: string;
}
