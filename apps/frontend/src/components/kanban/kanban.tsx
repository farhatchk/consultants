import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { BoardColumn, BoardContainer } from "./columns";
import {
  DndContext,
  type DragEndEvent,
  type DragOverEvent,
  DragOverlay,
  type DragStartEvent,
  useSensor,
  useSensors,
  KeyboardSensor,
  UniqueIdentifier,
  TouchSensor,
  MouseSensor,
} from "@dnd-kit/core";
import { SortableContext, arrayMove } from "@dnd-kit/sortable";
import { TaskCard } from "./TaskCard";
import type { Column } from "./columns";
import { hasDraggableData } from "./utils";
import { coordinateGetter } from "./multipleContainersKeyboardPreset";
import { IKanbanProps } from "types";
import { Task } from "@generatedTypes";
const defaultCols = [
  {
    id: "todo" as const,
    title: "A faire",
  },
  {
    id: "in-progress" as const,
    title: "En cours",
  },
  {
    id: "done" as const,
    title: "Termine",
  },
] satisfies Column[];

export type status = (typeof defaultCols)[number]["id"];

export function KanbanBoard({ tasks, setTasks }: IKanbanProps) {
  const columns = defaultCols;
  const columnsId = useMemo(() => columns.map((col) => col.id), [columns]);

  const [activeColumn, setActiveColumn] = useState<Column | null>(null);
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(MouseSensor),
    useSensor(TouchSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: coordinateGetter,
    })
  );

  return (
    <DndContext
      sensors={sensors}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragOver={onDragOver}
    >
      <div className="h-full overflow-hidden">
        <BoardContainer>
          <SortableContext items={columnsId}>
            {columns.map((col) => (
              <BoardColumn
                key={col.id}
                column={col}
                tasks={tasks?.filter((task) => task.status === col.id)}
              />
            ))}
          </SortableContext>
        </BoardContainer>
      </div>

      {typeof window !== "undefined" &&
        document &&
        createPortal(
          <DragOverlay>
            {activeColumn && (
              <BoardColumn
                isOverlay
                column={activeColumn}
                tasks={tasks?.filter((task) => task.status === activeColumn.id)}
              />
            )}
            {activeTask && (
              <TaskCard
                task={activeTask}
                isOverlay
                columnId={activeTask.status as string}
              />
            )}
          </DragOverlay>,
          document.body
        )}
    </DndContext>
  );

  function onDragStart(event: DragStartEvent) {
    if (!hasDraggableData(event.active)) return;
    const data = event.active.data.current;
    if (data?.type === "Task") {
      setActiveTask(data.task);
      return;
    }
  }

  function onDragEnd(event: DragEndEvent) {
    setActiveColumn(null);
    setActiveTask(null);

    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (!hasDraggableData(active)) return;

    const activeData = active.data.current;

    if (activeId === overId) return;

    const isActiveATask = activeData?.type === "Task";
    if (!isActiveATask) return;

    setTasks((tasks) => {
      const activeTaskIndex = tasks?.findIndex((t) => t.id === activeId);
      const overTaskIndex = tasks?.findIndex((t) => t.id === overId);
      const activeTask = tasks[activeTaskIndex];
      const overTask = tasks[overTaskIndex];

      if (activeTask && overTask && activeTask.status !== overTask.status) {
        // Prevent task movement across columns
        return tasks; // Don't change anything
      }

      return arrayMove(tasks, activeTaskIndex, overTaskIndex);
    });
  }

  function onDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    if (!hasDraggableData(active) || !hasDraggableData(over)) return;

    const activeData = active.data.current;
    const overData = over.data.current;

    const isActiveATask = activeData?.type === "Task";
    const isOverATask = overData?.type === "Task";

    if (!isActiveATask) return;

    // Prevent cross-column drag for tasks
    if (isActiveATask && isOverATask) {
      const activeTaskIndex = tasks?.findIndex((t) => t.id === activeId);
      const overTaskIndex = tasks?.findIndex((t) => t.id === overId);
      const activeTask = tasks[activeTaskIndex];
      const overTask = tasks[overTaskIndex];

      if (activeTask && overTask && activeTask.status !== overTask.status) {
        // Prevent task movement across columns
        return; // Disable cross-column drag for tasks
      }

      return arrayMove(tasks, activeTaskIndex, overTaskIndex);
    }

    const isOverAColumn = overData?.type === "Column";

    if (isActiveATask && isOverAColumn) {
      // Prevent task being moved to a different column
      if (activeData?.task.status !== overId) {
        return; // Disable task move to a different column
      }

      setTasks((tasks) => {
        const activeIndex = tasks?.findIndex((t) => t.id === activeId);
        const activeTask = tasks[activeIndex];
        if (activeTask) {
          activeTask.status = overId as status;
          return arrayMove(tasks, activeIndex, activeIndex);
        }
        return tasks;
      });
    }
  }
}
