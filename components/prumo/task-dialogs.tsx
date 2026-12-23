"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Field, Input, inputClasses } from "@/components/ui/field";
import {
  boardProjects,
  people,
  priorities,
  statuses,
  type Priority,
  type Task,
  type TaskStatus,
} from "@/lib/prumo/fixtures";
import { cn } from "@/lib/utils";

type TaskDetailProps = {
  task: Task | null;
  onClose: () => void;
  onMove: (id: string, status: TaskStatus) => void;
};

export function TaskDetailDialog({ task, onClose, onMove }: TaskDetailProps) {
  return (
    <Dialog open={task !== null} onOpenChange={(open) => !open && onClose()}>
      {task && (
        <DialogContent className="theme-prumo bg-card">
          <p className="mb-2 text-sm tabular-nums text-muted-foreground">
            {task.id}, {task.project}
          </p>
          <DialogTitle>{task.title}</DialogTitle>
          <DialogDescription>{task.description}</DialogDescription>
          <dl className="mt-6 grid grid-cols-3 gap-4 border-y py-4 text-sm">
            {[
              ["Responsável", task.assignee],
              ["Prazo", task.due],
              ["Prioridade", task.priority],
            ].map(([term, value]) => (
              <div key={term}>
                <dt className="text-muted-foreground">{term}</dt>
                <dd className="mt-1 font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          <fieldset className="mt-6">
            <legend className="mb-3 text-sm font-medium">Mover para</legend>
            <div className="grid grid-cols-2 gap-2">
              {statuses.map(({ value, label }) => (
                <label
                  key={value}
                  className={cn(
                    "flex h-11 cursor-pointer items-center justify-center rounded-md border text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
                    task.status === value
                      ? "border-primary bg-primary text-primary-foreground"
                      : "hover:border-muted-foreground",
                  )}
                >
                  <input
                    type="radio"
                    name="status"
                    value={value}
                    checked={task.status === value}
                    onChange={() => onMove(task.id, value)}
                    className="sr-only"
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        </DialogContent>
      )}
    </Dialog>
  );
}

export type NewTask = Omit<Task, "id" | "status" | "due">;

type NewTaskDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (task: NewTask) => void;
};

function SelectField({ id, label, name, options }: { id: string; label: string; name: string; options: readonly string[] }) {
  return (
    <Field id={id} label={label}>
      <select id={id} name={name} className={inputClasses}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </Field>
  );
}

export function NewTaskDialog({ open, onOpenChange, onCreate }: NewTaskDialogProps) {
  const [error, setError] = useState<string>();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    if (!text("title")) {
      setError("Dê um título para a tarefa.");
      return;
    }
    setError(undefined);
    onCreate({
      title: text("title"),
      description: text("description") || "Sem descrição.",
      project: text("project"),
      assignee: text("assignee"),
      priority: text("priority") as Priority,
    });
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setError(undefined);
        onOpenChange(next);
      }}
    >
      <DialogContent className="theme-prumo bg-card">
        <DialogTitle>Nova tarefa</DialogTitle>
        <DialogDescription>Ela entra em “A fazer” e some ao recarregar a página.</DialogDescription>
        <form noValidate onSubmit={submit} className="mt-6 grid gap-5">
          <Field id="tarefa-titulo" label="Título" error={error}>
            <Input id="tarefa-titulo" name="title" maxLength={90} aria-invalid={!!error} aria-describedby={error ? "tarefa-titulo-erro" : undefined} />
          </Field>
          <Field id="tarefa-descricao" label="Descrição (opcional)">
            <textarea id="tarefa-descricao" name="description" rows={3} className={cn(inputClasses, "h-auto py-2.5")} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <SelectField id="tarefa-projeto" label="Projeto" name="project" options={boardProjects} />
            <SelectField id="tarefa-pessoa" label="Responsável" name="assignee" options={people} />
            <SelectField id="tarefa-prioridade" label="Prioridade" name="priority" options={priorities} />
          </div>
          <Button type="submit">Criar tarefa</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
