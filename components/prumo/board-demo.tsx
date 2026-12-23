"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Circle, CircleCheck, CircleDashed, CircleDot, Columns3, List, Plus, Search } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";
import {
  boardProjects,
  initialTasks,
  statuses,
  type Priority,
  type Task,
  type TaskStatus,
} from "@/lib/prumo/fixtures";
import { cn } from "@/lib/utils";
import { NewTaskDialog, TaskDetailDialog, type NewTask } from "./task-dialogs";

const statusIcons = { todo: CircleDashed, doing: CircleDot, review: Circle, done: CircleCheck };
const statusColors: Record<TaskStatus, string> = {
  todo: "text-muted-foreground",
  doing: "text-primary",
  review: "text-[#9db7d6]",
  done: "text-[#7fb69a]",
};
const priorityColors: Record<Priority, string> = {
  alta: "text-destructive",
  média: "text-primary",
  baixa: "text-muted-foreground",
};

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

function StatusIcon({ status }: { status: TaskStatus }) {
  const Icon = statusIcons[status];
  return <Icon className={cn("size-4 shrink-0", statusColors[status])} aria-hidden />;
}

function TaskCard({ task, onOpen }: { task: Task; onOpen: () => void }) {
  return (
    <motion.li layout="position" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.22 }}>
      <button
        type="button"
        onClick={onOpen}
        className="grid w-full gap-3 rounded-md border bg-muted p-3.5 text-left transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/60"
      >
        <span className="text-xs tabular-nums text-muted-foreground">{task.id}</span>
        <span className="text-sm font-medium leading-snug">{task.title}</span>
        <span className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            <span className={priorityColors[task.priority]}>{task.priority}</span>, {task.due}
          </span>
          <span className="grid size-6 place-items-center rounded-full bg-border text-[10px] font-semibold text-foreground">
            <span aria-hidden>{initials(task.assignee)}</span>
            <span className="sr-only">Responsável: {task.assignee}</span>
          </span>
        </span>
      </button>
    </motion.li>
  );
}

export function BoardDemo() {
  const [tasks, setTasks] = useState(initialTasks);
  const [view, setView] = useState<"board" | "list">("board");
  const [project, setProject] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const term = query.trim().toLowerCase();
  const visible = tasks.filter(
    (task) =>
      (!project || task.project === project) &&
      (!term || `${task.id} ${task.title} ${task.assignee}`.toLowerCase().includes(term)),
  );
  const openTask = tasks.find((task) => task.id === openId) ?? null;
  const done = tasks.filter((task) => task.status === "done").length;

  function move(id: string, status: TaskStatus) {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, status } : task)));
  }

  function create(task: NewTask) {
    const next = Math.max(...tasks.map((item) => Number(item.id.slice(4)))) + 1;
    setTasks((current) => [{ ...task, id: `PRM-${next}`, status: "todo", due: "sem prazo" }, ...current]);
    // Garante que a tarefa recém-criada apareça.
    setProject(null);
    setQuery("");
    setCreating(false);
  }

  return (
    <div className="grid overflow-hidden rounded-lg border bg-card lg:grid-cols-[210px_minmax(0,1fr)]">
      <div className="border-b p-4 lg:border-b-0 lg:border-r lg:p-5">
        <p className="mb-3 text-sm font-medium" id="demo-projetos">
          Projetos
        </p>
        <div role="group" aria-labelledby="demo-projetos" className="flex gap-1.5 overflow-x-auto lg:flex-col">
          {[null, ...boardProjects].map((name) => {
            const count = tasks.filter((task) => !name || task.project === name).length;
            return (
              <button
                key={name ?? "todos"}
                type="button"
                aria-pressed={project === name}
                onClick={() => setProject(name)}
                className={cn(
                  "flex h-10 shrink-0 items-center justify-between gap-3 rounded-md px-3 text-sm transition-colors",
                  project === name ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {name ?? "Todos"}
                <span className="tabular-nums text-muted-foreground">{count}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-8 hidden lg:block">
          <p className="text-sm text-muted-foreground">
            {done} de {tasks.length} concluídas
          </p>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-muted" aria-hidden>
            <motion.div className="h-full origin-left bg-primary" initial={false} animate={{ scaleX: done / tasks.length }} />
          </div>
        </div>
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-3 border-b p-4">
          <div className="relative min-w-40 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <Input type="search" aria-label="Buscar tarefas" placeholder="Buscar tarefas" value={query} onChange={(event) => setQuery(event.target.value)} className="pl-9" />
          </div>
          <div role="group" aria-label="Visualização" className="flex rounded-md border">
            {(
              [
                ["board", "Quadro", Columns3],
                ["list", "Lista", List],
              ] as const
            ).map(([value, label, Icon]) => (
              <button
                key={value}
                type="button"
                aria-pressed={view === value}
                aria-label={label}
                onClick={() => setView(value)}
                className={cn("grid size-11 place-items-center rounded-md transition-colors", view === value ? "bg-muted text-primary" : "text-muted-foreground hover:text-foreground")}
              >
                <Icon className="size-4" aria-hidden />
              </button>
            ))}
          </div>
          <Button onClick={() => setCreating(true)}>
            <Plus aria-hidden />
            Nova tarefa
          </Button>
        </div>

        <p className="sr-only" aria-live="polite">
          {visible.length} tarefas exibidas
        </p>

        {visible.length === 0 ? (
          <div className="grid h-[440px] place-content-center justify-items-center gap-4 p-6 text-center">
            <p className="text-muted-foreground">Nenhuma tarefa corresponde a esta busca.</p>
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setProject(null);
              }}
            >
              Limpar filtros
            </Button>
          </div>
        ) : view === "board" ? (
          <div className="grid h-[440px] snap-x snap-mandatory auto-cols-[78%] grid-flow-col gap-4 overflow-auto p-4 sm:auto-cols-[46%] xl:auto-cols-fr" tabIndex={0} role="region" aria-label="Quadro de tarefas">
            {statuses.map(({ value, label }) => {
              const column = visible.filter((task) => task.status === value);
              return (
                <section key={value} aria-label={label} className="snap-start">
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-medium">
                    <StatusIcon status={value} />
                    {label}
                    <span className="tabular-nums text-muted-foreground">{column.length}</span>
                  </h3>
                  <ul className="relative grid gap-2.5">
                    <AnimatePresence initial={false} mode="popLayout">
                      {column.map((task) => (
                        <TaskCard key={task.id} task={task} onOpen={() => setOpenId(task.id)} />
                      ))}
                    </AnimatePresence>
                  </ul>
                </section>
              );
            })}
          </div>
        ) : (
          <ul className="h-[440px] overflow-y-auto">
            {visible.map((task) => (
              <li key={task.id} className="border-b">
                <button type="button" onClick={() => setOpenId(task.id)} className="flex min-h-13 w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors hover:bg-muted">
                  <StatusIcon status={task.status} />
                  <span className="hidden w-16 shrink-0 tabular-nums text-muted-foreground sm:block">{task.id}</span>
                  <span className="min-w-0 flex-1 truncate">{task.title}</span>
                  <span className="shrink-0 text-muted-foreground">{task.due}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <TaskDetailDialog task={openTask} onClose={() => setOpenId(null)} onMove={move} />
      <NewTaskDialog open={creating} onOpenChange={setCreating} onCreate={create} />
    </div>
  );
}
