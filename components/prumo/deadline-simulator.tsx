"use client";

import { useId, useState } from "react";
import { PlumbLine } from "./plumb-line";

const TARGET_WEEKS = 6;
const TASKS_PER_PERSON = 3.2;
const weeksFormat = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

function weeksLabel(value: number) {
  return `${weeksFormat.format(value)} ${value < 2 ? "semana" : "semanas"}`;
}

type SliderProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

function Slider({ label, value, min, max, onChange }: SliderProps) {
  const id = useId();
  return (
    <div>
      <div className="flex justify-between">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id} className="tabular-nums text-primary">
          {value}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-1 h-11 w-full cursor-pointer accent-primary"
      />
    </div>
  );
}

export function DeadlineSimulator() {
  const [scope, setScope] = useState(96);
  const [team, setTeam] = useState(4);

  const weeks = scope / (team * TASKS_PER_PERSON);
  const drift = Math.round((weeks - TARGET_WEEKS) * 10) / 10;
  const onTrack = Math.abs(drift) < 0.3;
  const angle = onTrack ? 0 : Math.max(-26, Math.min(26, drift * 5));
  const verdict = onTrack
    ? "No prumo. A entrega cai na data combinada."
    : drift > 0
      ? `Passa da data em ${weeksLabel(drift)}. Corte escopo ou some gente.`
      : `Sobra ${weeksLabel(-drift)}. Dá para caber mais.`;

  return (
    <div className="grid h-full overflow-hidden rounded-lg border bg-card md:grid-cols-[1fr_1.1fr]">
      <div className="grid content-between gap-10 p-6 sm:p-9">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">O fio avisa antes do atraso</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Mude o escopo e o time. O fio inclina quando a conta não fecha em seis semanas.
          </p>
        </div>
        <div className="grid gap-4">
          <Slider label="Tarefas no ciclo" value={scope} min={20} max={140} onChange={setScope} />
          <Slider label="Pessoas no time" value={team} min={2} max={9} onChange={setTeam} />
        </div>
      </div>
      <div className="relative flex min-h-[340px] flex-col justify-end border-t bg-background p-6 sm:p-9 md:border-l md:border-t-0">
        <div aria-hidden className="absolute inset-x-0 top-0 flex h-[230px] justify-center">
          <span className="absolute inset-y-0 border-l border-dashed border-muted-foreground/50" />
          <PlumbLine angle={-angle} className="h-[210px]" />
        </div>
        <p aria-live="polite" className="relative min-h-14 text-lg font-medium leading-snug">
          {verdict}
        </p>
      </div>
    </div>
  );
}
