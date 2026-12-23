"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SignupDialog } from "./signup-dialog";

const links = [
  { href: "#demonstracao", label: "Demonstração" },
  { href: "#recursos", label: "Recursos" },
  { href: "#planos", label: "Planos" },
  { href: "#perguntas", label: "Perguntas" },
];

export function PrumoLogo() {
  return (
    <span className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
      <svg viewBox="0 0 20 26" className="h-6 w-5" aria-hidden>
        <path d="M10 0v9" stroke="#ddb067" strokeWidth="1.5" />
        <path d="M3 9h14l-3 8-4 9-4-9z" fill="#ddb067" />
      </svg>
      Prumo
    </span>
  );
}

export function PrumoNavbar() {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md"
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#conteudo" aria-label="Prumo, início da página">
          <PrumoLogo />
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="py-3 text-sm text-muted-foreground transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <SignupDialog>
            <Button size="sm">Criar conta</Button>
          </SignupDialog>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-expanded={open}
            aria-controls="menu-prumo"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </Button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-prumo"
            aria-label="Menu móvel"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-full grid border-b bg-background px-5 pb-5 md:hidden"
          >
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="border-b py-4 text-lg">
                {link.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
