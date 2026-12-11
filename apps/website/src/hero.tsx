import { type CSSProperties, Fragment } from "react";
import { POSTS } from "./blog/posts.ts";
import { track } from "./pegada.ts";
import { personalProjects, type Project, products, projects } from "./projects.ts";

const button =
  "rounded-full select-none px-5 py-2.5 text-sm font-medium ring-1 ring-(--line) transition hover:ring-(--muted)";

export function Hero() {
  const latest = POSTS[0];

  return (
    <section className="grid items-center gap-12 pt-16 pb-16 sm:pt-24 sm:pb-20 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-10 lg:pt-28">
      <div>
        <p className="font-mono text-sm text-(--muted)">Oi, eu sou</p>
        <h1 className="mt-3 font-display text-6xl leading-[0.9] font-extrabold tracking-tight sm:text-8xl">
          Rafael Franco
        </h1>
        <p className="mt-8 max-w-xl text-2xl leading-snug font-medium tracking-tight text-balance sm:text-3xl">
          Faço produtos inteiros, da tela ao servidor, e coloco no ar.
        </p>
        <p className="mt-5 max-w-xl text-lg text-pretty text-(--muted)">
          <Pitches />
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#projetos"
            className="rounded-full select-none bg-(--fg) px-5 py-2.5 text-sm font-medium text-(--bg) transition hover:opacity-85"
          >
            Ver trabalhos ↓
          </a>
          <a href="#contato" className={button}>
            Contato
          </a>
          <a href="/blog/" className={button}>
            Blog
          </a>
          <a
            href="https://github.com/rfoel"
            target="_blank"
            rel="noopener"
            onClick={() => track("github_aberto", { origem: "topo" })}
            className={button}
          >
            GitHub ↗
          </a>
        </div>

        <p className="mt-8 font-mono text-xs text-pretty text-(--muted)">
          {projects.length} projetos · {POSTS.length} posts no blog · último:{" "}
          <a href={`/blog/${latest.slug}/`} className="text-(--fg) hover:underline">
            {latest.title}
          </a>
        </p>
      </div>

      <ProjectFan />
    </section>
  );
}

// "Um email temporário para testes, xadrez numa esteira de sushi, … e uns projetos que fiz para
// mim.": cada produto com a cor dele, levando ao painel; o fim leva aos projetos pessoais
function Pitches() {
  return (
    <>
      {products.map((project, i) => (
        <Fragment key={project.slug}>
          {i > 0 ? ", " : ""}
          <a
            href={`#${project.slug}`}
            onClick={() => track("projeto_aberto", { projeto: project.slug, destino: "topo" })}
            className="text-(--fg) underline decoration-2 underline-offset-4 transition hover:decoration-4"
            style={{ textDecorationColor: project.color }}
          >
            {i === 0 ? capitalize(project.pitch) : project.pitch}
          </a>
        </Fragment>
      ))}
      {personalProjects.length > 0 ? (
        <>
          {" e "}
          <a
            href="#pessoais"
            className="text-(--fg) underline decoration-(--muted) decoration-2 underline-offset-4 transition hover:decoration-4"
          >
            uns apps que fiz para mim
          </a>
        </>
      ) : null}
      .
    </>
  );
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// A ordem no leque: a tela mais forte no meio, por cima das outras; as que não estão na lista
// (um produto novo) entram nas pontas
const FAN_ORDER = ["pegada", "kaitenmate", "retrucada", "gatobu", "saci"];
const rank = (p: Project) => {
  const i = FAN_ORDER.indexOf(p.slug);
  return i === -1 ? FAN_ORDER.length : i;
};

// As telas dos produtos num leque: abrem ao passar o mouse, e cada uma leva ao painel do projeto.
// O deslocamento de cada carta sai de --o (de -2 a 2 com cinco produtos), em CSS puro.
function ProjectFan() {
  const fan = products.toSorted((a, b) => rank(a) - rank(b));
  const middle = (fan.length - 1) / 2;

  return (
    <div className="group/fan relative mx-auto aspect-[3/2] w-full max-w-[560px] sm:aspect-[4/3] lg:max-w-none">
      {fan.map((project, i) => (
        <FanCard key={project.slug} project={project} offset={i - middle} />
      ))}
    </div>
  );
}

function FanCard({ project, offset }: { project: Project; offset: number }) {
  return (
    <a
      href={`#${project.slug}`}
      aria-label={`${project.name}: ${project.tagline}`}
      onClick={() => track("projeto_aberto", { projeto: project.slug, destino: "leque" })}
      style={{ "--o": offset, zIndex: 10 - Math.abs(offset) } as CSSProperties}
      className="absolute top-[12%] left-[20%] w-[60%] origin-[50%_120%] overflow-hidden rounded-xl shadow-xl ring-1 shadow-black/20 ring-black/10 transition-[transform,translate] duration-500 ease-out [transform:translateX(calc(var(--o)*9%))_rotate(calc(var(--o)*5deg))] hover:z-20! hover:-translate-y-4 group-hover/fan:[transform:translateX(calc(var(--o)*14%))_rotate(calc(var(--o)*7deg))] motion-reduce:transition-none sm:top-[16%] sm:left-[14%] sm:w-[72%] sm:[transform:translateX(calc(var(--o)*10%))_rotate(calc(var(--o)*6deg))] sm:group-hover/fan:[transform:translateX(calc(var(--o)*17%))_rotate(calc(var(--o)*9deg))]"
    >
      <img
        src={`/projects/${project.slug}-600.webp`}
        srcSet={`/projects/${project.slug}-600.webp 600w, /projects/${project.slug}.webp 1200w`}
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 72vw, 60vw"
        alt=""
        width={1200}
        height={800}
        className="block w-full"
      />
    </a>
  );
}
