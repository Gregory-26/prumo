import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { BoardDemo } from "@/components/prumo/board-demo";
import { DeadlineSimulator } from "@/components/prumo/deadline-simulator";
import { Faq } from "@/components/prumo/faq";
import { PrumoLogo, PrumoNavbar } from "@/components/prumo/navbar";
import { PlumbLine } from "@/components/prumo/plumb-line";
import { Pricing } from "@/components/prumo/pricing";
import { SignupDialog } from "@/components/prumo/signup-dialog";
import { Button } from "@/components/ui/button";
import { testimonials } from "@/lib/prumo/fixtures";

const title = "Prumo — gestão de projetos que mostra o desvio cedo";
const description =
  "Projeto fictício de portfólio: landing page de um SaaS de gestão de projetos com quadro de tarefas interativo e simulador de prazo.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/projetos/prumo", locale: "pt_BR", type: "website" },
};

const h2 = "type-narrow text-4xl font-semibold leading-[1.02] tracking-[-0.025em] sm:text-6xl";
const container = "mx-auto max-w-[1280px] px-5 sm:px-8";

const benefits = [
  { value: "11 min", text: "é o tempo da reunião de segunda quando o quadro já está em dia." },
  { value: "2 cliques", text: "separam uma ideia solta de uma tarefa com responsável." },
  { value: "Sexta, 16h", text: "o resumo da semana chega pronto para quem precisa saber." },
];

const footerGroups: { title: string; links: [label: string, href: string][] }[] = [
  { title: "Produto", links: [["Demonstração", "#demonstracao"], ["Recursos", "#recursos"], ["Planos", "#planos"]] },
  { title: "Ajuda", links: [["Perguntas", "#perguntas"], ["Relatos", "#relatos"]] },
];

export default function PrumoPage() {
  return (
    <div className="theme-prumo min-h-dvh overflow-x-clip">
      <PrumoNavbar />
      <main id="conteudo" className="scroll-mt-16">
        <section className={`${container} relative pb-16 pt-20 sm:pb-24 sm:pt-32`}>
          <PlumbLine className="absolute right-6 top-0 h-[150px] sm:right-24 sm:h-[340px] lg:right-52 lg:h-[430px]" />
          <h1 className="type-narrow relative max-w-[11ch] text-[clamp(3.5rem,11vw,9rem)] font-semibold leading-[0.88] tracking-[-0.035em]">
            Todo projeto entorta.
          </h1>
          <p className="relative mt-8 max-w-[44ch] text-lg leading-relaxed text-muted-foreground sm:text-xl">
            O Prumo mostra o desvio enquanto ainda dá para corrigir. Tarefas, prazos e pessoas em um
            quadro só, com um fio que aponta para a data de entrega.
          </p>
          <div className="relative mt-9 flex flex-wrap gap-3">
            <SignupDialog>
              <Button size="lg">Criar conta</Button>
            </SignupDialog>
            <Button asChild size="lg" variant="outline">
              <a href="#demonstracao">
                Mexer no quadro
                <ArrowRight aria-hidden />
              </a>
            </Button>
          </div>
        </section>

        <section id="demonstracao" aria-label="Demonstração do produto" className={`${container} scroll-mt-24`}>
          <Reveal>
            <BoardDemo />
          </Reveal>
          <p className="mt-4 text-sm text-muted-foreground">
            Dados simulados. Abra uma tarefa, mude a etapa ou crie a sua.
          </p>
        </section>

        <section id="recursos" className={`${container} scroll-mt-16 pt-28 sm:pt-44`}>
          <h2 className={`${h2} max-w-[16ch]`}>Menos relatório, mais régua.</h2>
          <div className="mt-12 grid gap-4 lg:grid-cols-6">
            <Reveal className="lg:col-span-6">
              <DeadlineSimulator />
            </Reveal>
            <Reveal className="lg:col-span-2">
              <div className="flex h-full flex-col justify-between gap-12 rounded-lg bg-foreground p-6 text-background sm:p-9">
                <ol className="grid gap-2" aria-label="Exemplo de ciclos">
                  {["Ciclo 7", "Ciclo 8", "Ciclo 9"].map((cycle, index) => (
                    <li key={cycle} className="flex items-center gap-3 text-sm font-medium">
                      <span className="w-14 shrink-0">{cycle}</span>
                      <span aria-hidden className="h-6 rounded-sm bg-background" style={{ width: `${[68, 44, 22][index]}%`, opacity: [1, 0.55, 0.25][index] }} />
                    </li>
                  ))}
                </ol>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">Ciclos de seis semanas</h3>
                  <p className="mt-3 leading-relaxed text-background/75">
                    O que não coube volta para a mesa. Nada se arrasta sozinho para o ciclo seguinte.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-4" delay={0.08}>
              <div className="grid h-full gap-8 rounded-lg border bg-card p-6 sm:p-9 md:grid-cols-2">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">A semana já vem escrita</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    O resumo nasce do que o time moveu no quadro. Você revisa, corta e envia.
                  </p>
                </div>
                <blockquote className="rounded-md bg-muted p-5 leading-relaxed">
                  <p className="font-medium">App do Mirante, semana 19</p>
                  <p className="mt-3 text-muted-foreground">
                    O pagamento por Pix entrou em teste. A reserva sem conexão segue com Iara e é o
                    que pode mexer na data.
                  </p>
                  <p className="mt-3 text-primary">Desvio atual: meia semana.</p>
                </blockquote>
              </div>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="beneficios" className={`${container} pt-28 sm:pt-44`}>
          <h2 id="beneficios" className={`${h2} max-w-[18ch] lg:ml-auto`}>
            O que muda na segunda-feira.
          </h2>
          <dl className="mt-12">
            {benefits.map(({ value, text }) => (
              <Reveal key={value} className="grid gap-2 border-t py-7 sm:grid-cols-[1fr_1.2fr] sm:items-baseline">
                <dt className="type-narrow text-4xl font-semibold tracking-tight text-primary sm:text-5xl">{value}</dt>
                <dd className="max-w-[42ch] text-lg leading-relaxed">{text}</dd>
              </Reveal>
            ))}
          </dl>
          <p className="text-sm text-muted-foreground">Números ilustrativos de um produto fictício.</p>
        </section>

        <section id="planos" className={`${container} scroll-mt-16 pt-28 sm:pt-44`}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 className={h2}>Preço por pessoa.</h2>
            <p className="max-w-[36ch] text-muted-foreground">
              Comece sem cartão. Quem só comenta ou acompanha não entra na conta.
            </p>
          </div>
          <Pricing />
        </section>

        <section id="relatos" aria-labelledby="relatos-titulo" className={`${container} scroll-mt-16 pt-28 sm:pt-44`}>
          <h2 id="relatos-titulo" className="text-lg font-medium text-muted-foreground">
            Depoimentos fictícios, escritos para este portfólio
          </h2>
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-20">
            {[testimonials.slice(0, 1), testimonials.slice(1)].map((group, column) => (
              <div key={column} className="grid content-end gap-10">
                {group.map(({ quote, name, role }) => (
                  <figure key={name}>
                    <blockquote className={column === 0 ? "type-narrow text-4xl font-medium leading-[1.08] tracking-tight sm:text-6xl" : "text-xl leading-snug"}>
                      “{quote}”
                    </blockquote>
                    <figcaption className="mt-5">
                      {name}
                      <span className="block text-sm text-muted-foreground">{role}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section id="perguntas" className={`${container} grid scroll-mt-16 gap-10 pt-28 sm:pt-44 lg:grid-cols-[1fr_1.4fr]`}>
          <h2 className={h2}>Perguntas de obra.</h2>
          <Faq />
        </section>

        <section className={`${container} relative mt-28 pb-24 pt-52 sm:mt-44`}>
          <PlumbLine angle={0} className="absolute left-1/2 top-0 -ml-3.5 h-44" />
          <div className="grid justify-items-center gap-8 text-center">
            <h2 className={`${h2} max-w-[14ch] sm:text-7xl`}>Ponha o próximo no prumo.</h2>
            <SignupDialog>
              <Button size="lg">Criar conta</Button>
            </SignupDialog>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className={`${container} grid gap-10 py-14 sm:grid-cols-[1.6fr_1fr_1fr_1fr]`}>
          <div>
            <PrumoLogo />
            <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-muted-foreground">
              Marca, preços e pessoas fictícios. Projeto de portfólio, sem relação com empresas reais.
            </p>
          </div>
          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <p className="text-sm font-medium">{group.title}</p>
              <ul className="mt-2">
                {group.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="inline-flex min-h-10 items-center text-sm text-muted-foreground hover:text-foreground">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </footer>
    </div>
  );
}
