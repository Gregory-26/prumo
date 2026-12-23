"use client";

import { Check } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, Input } from "@/components/ui/field";

type Errors = { name?: string; email?: string };

export function SignupDialog({ children, plan }: { children: ReactNode; plan?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState<string | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const next: Errors = {};
    if (!name) next.name = "Escreva seu nome.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Escreva um e-mail completo, como nome@empresa.com.";
    }
    setErrors(next);
    if (!next.name && !next.email) setDone(name.split(" ")[0]);
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (open) {
          setErrors({});
          setDone(null);
        }
      }}
    >
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="theme-prumo bg-card">
        {done ? (
          <div role="status">
            <Check className="mb-5 size-8 text-primary" aria-hidden />
            <DialogTitle>Tudo certo, {done}.</DialogTitle>
            <DialogDescription>
              Em um produto real, sua conta seria criada agora. Como esta é uma demonstração, nada
              foi enviado nem guardado.
            </DialogDescription>
            <DialogClose asChild>
              <Button className="mt-6">Voltar à página</Button>
            </DialogClose>
          </div>
        ) : (
          <>
            <DialogTitle>{plan ? `Plano ${plan}` : "Criar conta"}</DialogTitle>
            <DialogDescription>
              Formulário de demonstração. Seus dados não saem do navegador.
            </DialogDescription>
            <form noValidate onSubmit={submit} className="mt-6 grid gap-5">
              <Field id="conta-nome" label="Nome" error={errors.name}>
                <Input id="conta-nome" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "conta-nome-erro" : undefined} />
              </Field>
              <Field id="conta-email" label="E-mail de trabalho" error={errors.email}>
                <Input id="conta-email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "conta-email-erro" : undefined} />
              </Field>
              <Button type="submit">Criar conta</Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
