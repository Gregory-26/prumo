"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { plans } from "@/lib/prumo/fixtures";
import { cn } from "@/lib/utils";
import { SignupDialog } from "./signup-dialog";

export function Pricing() {
  const [annual, setAnnual] = useState(true);
  return (
    <>
      <div role="group" aria-label="Forma de cobrança" className="inline-flex rounded-md border p-1">
        {[
          { value: false, label: "Mensal" },
          { value: true, label: "Anual, com desconto" },
        ].map(({ value, label }) => (
          <button
            key={label}
            type="button"
            aria-pressed={annual === value}
            onClick={() => setAnnual(value)}
            className={cn("h-11 rounded-sm px-4 text-sm font-medium transition-colors", annual === value ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground")}
          >
            {label}
          </button>
        ))}
      </div>

      <ul className="mt-10 border-t">
        {plans.map((plan) => {
          const price = annual ? plan.annual : plan.monthly;
          const { featured } = plan;
          return (
            <li
              key={plan.name}
              className={cn(
                "grid gap-6 border-b py-8 md:grid-cols-[1.1fr_1fr_1.5fr_auto] md:items-center md:gap-8",
                featured && "-mx-5 rounded-lg border-transparent bg-primary px-5 text-primary-foreground sm:-mx-8 sm:px-8 md:py-12",
              )}
            >
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">{plan.name}</h3>
                <p className={cn("mt-1", featured ? "text-primary-foreground/80" : "text-muted-foreground")}>{plan.audience}</p>
              </div>
              <p>
                <span className="text-4xl font-semibold tabular-nums tracking-tight">{price === 0 ? "Grátis" : `R$ ${price}`}</span>
                {price > 0 && <span className="block text-sm">por pessoa, ao mês</span>}
              </p>
              <ul className="grid gap-1.5 text-sm">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <SignupDialog plan={plan.name}>
                <Button variant={featured ? "default" : "outline"} className={cn("w-full md:w-44", featured && "bg-primary-foreground text-primary hover:bg-primary-foreground/85")}>
                  {plan.cta}
                </Button>
              </SignupDialog>
            </li>
          );
        })}
      </ul>
    </>
  );
}
