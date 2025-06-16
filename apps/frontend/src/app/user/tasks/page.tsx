"use client";

import { TaskPage } from "@/components/tasks/TaskPage";
import { ClientProvider } from "@/contexts/ClientContext";

export default function TasksPage() {
  return (
    <ClientProvider>
      <TaskPage />
    </ClientProvider>
  );
}
