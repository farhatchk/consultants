"use client";

import type React from "react";

import { useSortable } from "@dnd-kit/sortable";
import { useDndContext, type UniqueIdentifier } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { useMemo } from "react";
import { TaskCard } from "./TaskCard";
import { cva } from "class-variance-authority";
import { Card, CardContent, CardHeader } from "../ui/card";
import { ScrollArea } from "../ui/scroll-area";
import type { Task } from "@generatedTypes";
import dayjs from "dayjs";

export interface Column {
  id: UniqueIdentifier;
  title: string;
}

export type ColumnType = "Column";

export interface ColumnDragData {
  type: ColumnType;
  column: Column;
}

interface BoardColumnProps {
  column: Column;
  tasks: Task[];
  isOverlay?: boolean;
}

export function BoardColumn({ column, tasks, isOverlay }: BoardColumnProps) {
  const sortedTasks = useMemo(() => {
    return tasks?.sort((a, b) => {
      if (column.id === "todo") {
        return dayjs(b.createdAt).diff(dayjs(a.createdAt));
      }
      return dayjs(b.updatedAt).diff(dayjs(a.updatedAt));
    });
  }, [tasks, column.id]);

  const { transform, transition } = useSortable({
    id: column.id,
    data: {
      type: "Column",
      column,
    } satisfies ColumnDragData,
    attributes: {
      roleDescription: `Column: ${column.title}`,
    },
  });

  const style = {
    transition,
    transform: CSS.Translate.toString(transform),
  };

  return (
    <Card
      style={style}
      className="h-full max-w-full flex flex-col flex-1 snap-center shadow-md overflow-hidden bg-slate-50 border border-slate-200"
    >
      <CardHeader className="p-4 font-semibold border-b bg-slate-100 text-left flex flex-row space-center items-center">
        <span className="mr-auto text-slate-700"> {column.title}</span>
      </CardHeader>
      <ScrollArea className="bg-slate-50">
        <CardContent className="flex flex-grow flex-col gap-3 p-3">
          {sortedTasks?.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              columnId={column.id as string}
            />
          ))}
        </CardContent>
      </ScrollArea>
    </Card>
  );
}

export function BoardContainer({ children }: { children: React.ReactNode }) {
  const dndContext = useDndContext();

  const variations = cva("flex pb-4 h-full overflow-hidden", {
    variants: {
      dragging: {
        default: "snap-x snap-mandatory",
        active: "snap-none",
      },
    },
  });

  return (
    <div
      className={variations({
        dragging: dndContext.active ? "active" : "default",
      })}
    >
      <div className="flex gap-4 items-center flex-row justify-center w-full p-4">
        {children}
      </div>
    </div>
  );
}
