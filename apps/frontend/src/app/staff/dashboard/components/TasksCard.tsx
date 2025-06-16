"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import type { Task } from "@generatedTypes";
import { useRef, useState, useEffect } from "react";

interface TasksCardProps {
  tasks: Task[];
  onViewAllTasks: () => void;
}

export function TasksCard({ tasks, onViewAllTasks }: TasksCardProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftScroll, setShowLeftScroll] = useState(false);
  const [showRightScroll, setShowRightScroll] = useState(false);

  const checkScrollButtons = () => {
    if (!scrollContainerRef.current) return;

    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setShowLeftScroll(scrollLeft > 0);
    setShowRightScroll(scrollLeft < scrollWidth - clientWidth - 10);
  };

  const scroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;

    const scrollAmount = 300;
    const newScrollLeft =
      direction === "left"
        ? scrollContainerRef.current.scrollLeft - scrollAmount
        : scrollContainerRef.current.scrollLeft + scrollAmount;

    scrollContainerRef.current.scrollTo({
      left: newScrollLeft,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    checkScrollButtons();
    const scrollContainer = scrollContainerRef.current;

    if (scrollContainer) {
      scrollContainer.addEventListener("scroll", checkScrollButtons);
      window.addEventListener("resize", checkScrollButtons);

      setTimeout(checkScrollButtons, 500);

      return () => {
        scrollContainer.removeEventListener("scroll", checkScrollButtons);
        window.removeEventListener("resize", checkScrollButtons);
      };
    }
  }, [tasks]);

  const getImporanceLabel = (importance: string) => {
    switch (importance) {
      case "high":
        return "Urgent";
      case "Normal":
        return "Normal";
      case "low":
        return "Basse";
      default:
        return "Normal";
    }
  };

  return (
    <Card className="bg-white shadow-md border-0">
      <CardHeader className="flex flex-row justify-between bg-slate-50 border-b">
        <CardTitle className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          Tâches en cours
        </CardTitle>
        <CardDescription>Vos tâches prioritaires</CardDescription>
      </CardHeader>
      <CardContent className="p-6 pb-0 relative">
        {/* Scroll buttons */}
        {showLeftScroll && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-1 shadow-md border border-slate-200 hover:bg-slate-50"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-5 w-5 text-slate-600" />
          </button>
        )}

        {showRightScroll && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-1 shadow-md border border-slate-200 hover:bg-slate-50"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-5 w-5 text-slate-600" />
          </button>
        )}

        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto pb-4 gap-4 scrollbar-hide"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <Card
                key={task.id}
                className="border border-slate-200 shadow-sm hover:shadow transition-shadow duration-200 bg-white flex-shrink-0 flex flex-col overflow-hidden"
                style={{ width: "calc(100% - 1rem)", maxWidth: "300px" }}
              >
                <CardHeader className="p-4 bg-slate-50 border-b flex flex-col min-h-[5rem] max-h-[5rem] overflow-hidden">
                  <CardTitle className="text-base">{task.title}</CardTitle>
                  {task.client && (
                    <CardDescription className="text-slate-600">
                      {task.client.firstname + " " + task.client.lastname}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent className="p-4 min-h-[3rem]">
                  {task.description && (
                    <p className="text-sm line-clamp-1 text-slate-700">
                      {task.description}
                    </p>
                  )}
                </CardContent>
                <CardFooter className="p-4 pt-0 flex justify-between items-center">
                  <Badge
                    variant="outline"
                    className={`
                      ${
                        task.importance === "high"
                          ? "bg-red-50 text-red-700 border-red-200"
                          : task.importance === "Normal"
                            ? "bg-amber-50 text-amber-700 border-amber-200"
                            : "bg-green-50 text-green-700 border-green-200"
                      }
                    `}
                  >
                    {getImporanceLabel(task?.importance ?? "")}
                  </Badge>
                  {task.dueDate && (
                    <span className="text-xs font-medium text-slate-600">
                      Échéance:{" "}
                      {new Date(task.dueDate).toLocaleDateString("fr-FR")}
                    </span>
                  )}
                </CardFooter>
              </Card>
            ))
          ) : (
            <div className="w-full text-center py-12 text-slate-500 bg-slate-50 rounded-lg border border-slate-200">
              Aucune tâche en cours
            </div>
          )}
        </div>

        <style jsx global>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
        `}</style>
      </CardContent>
      {tasks.length > 0 && (
        <CardFooter className="bg-slate-50 border-t p-4">
          <Button
            variant="outline"
            className="w-full bg-white hover:bg-slate-100 border-slate-200"
            onClick={onViewAllTasks}
          >
            Voir toutes les tâches
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
