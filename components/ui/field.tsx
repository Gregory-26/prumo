import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const inputClasses =
  "h-11 w-full rounded-md border bg-background px-3 text-base text-foreground placeholder:text-muted-foreground aria-invalid:border-destructive";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(inputClasses, className)} {...props} />;
}

type FieldProps = { id: string; label: string; error?: string; children: ReactNode };

/** O campo filho deve usar id={id} e aria-describedby={`${id}-erro`} quando houver erro. */
export function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-erro`} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
