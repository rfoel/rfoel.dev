import type { CSSProperties } from "react";
import { PostList } from "./blog/pages.tsx";
import { POSTS } from "./blog/posts.ts";
import { Contact } from "./contact.tsx";
import { Monogram } from "./monogram.tsx";
import { track } from "./pegada.ts";
import { openSource, personalProjects, type Project, products } from "./projects.ts";
import { Rotator } from "./rotator.tsx";

// Para o evento projeto_aberto: para onde o link leva
const destination = (href: string) =>
  href.includes("github.com") ? "github" : href.includes("npmjs.com") ? "npm" : "site";

export function App() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-8">
      <main>
        <section className="grid items-center gap-8 pt-16 pb-16 sm:pt-24 lg:min-h-[88vh] lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-12 lg:py-12">
          <div>
            <p className="font-mono text-sm text-(--muted)">Oi, eu sou</p>
            <h1 className="mt-3 font-display text-6xl leading-[0.9] font-extrabold tracking-tight sm:text-8xl">
              Rafael Franco
            </h1>
            <p className="mt-8 text-2xl leading-snug font-medium tracking-tight sm:text-3xl">
              Eu faço software <br />
              <Rotator
                phrases={[
                  "que dá gosto de usar.",
                  "do pixel ao servidor.",
                  "que conversa com IA.",
                  "que cabe no bolso.",
                  "só pra ver se dá certo.",
                ]}
              />
            </p>
            <p className="mt-6 max-w-xl text-lg text-pretty text-(--muted)">
              Interface, código e infraestrutura: gosto de cuidar de tudo, e de ver gente usando no
              fim. Aqui embaixo tem uma amostra.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#projetos"
                className="rounded-full select-none bg-(--fg) px-5 py-2.5 text-sm font-medium text-(--bg) transition hover:opacity-85"
              >
                Ver trabalhos ↓
              </a>
              <a
                href="#contato"
                className="rounded-full select-none px-5 py-2.5 text-sm font-medium ring-1 ring-(--line) transition hover:ring-(--muted)"
              >
                Contato
              </a>
              <a
                href="/blog/"
                className="rounded-full select-none px-5 py-2.5 text-sm font-medium ring-1 ring-(--line) transition hover:ring-(--muted)"
              >
                Blog
              </a>
              <a
                href="https://github.com/rfoel"
                target="_blank"
                rel="noopener"
                onClick={() => track("github_aberto", { origem: "topo" })}
                className="rounded-full select-none px-5 py-2.5 text-sm font-medium ring-1 ring-(--line) transition hover:ring-(--muted)"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[460px] lg:max-w-none">
            <Monogram className="w-full" />
          </div>
        </section>

        <div className="mb-8 flex items-end justify-between gap-6 border-t border-(--line) pt-10">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Uma amostra
          </h2>
        </div>

        <div id="projetos" className="flex scroll-mt-6 flex-col gap-6 pb-24 sm:gap-8">
          {products.map((project, index) => (
            <ProjectPanel key={project.slug} project={project} index={index} />
          ))}
        </div>

        <section className="border-t border-(--line) py-12 sm:py-16">
          <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Projetos pessoais
          </h2>
          <p className="mt-2 mb-8 max-w-2xl text-pretty text-(--muted)">
            Coisas que eu fiz para mim: um treinador de corrida, um jeito de tirar as fotos de uma
            câmera de chaveiro e o painel de um Honda dos anos 90 no iPhone.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {personalProjects.map((project) => (
              <PersonalCard key={project.slug} project={project} />
            ))}
          </div>
        </section>

        <section className="border-t border-(--line) py-12 sm:py-16">
          <h2 className="mb-6 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Open source
          </h2>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {openSource.map((lib) => (
              <li
                key={lib.slug}
                className="flex flex-col gap-1 border-t border-(--line) py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div className="min-w-0">
                  <a
                    href={lib.github}
                    target="_blank"
                    rel="noopener"
                    onClick={() =>
                      track("projeto_aberto", { projeto: lib.slug, destino: "github" })
                    }
                    className="font-mono text-sm font-medium hover:underline"
                  >
                    {lib.name}
                  </a>
                  <p className="mt-1 text-sm text-pretty text-(--muted)">{lib.description}</p>
                </div>
                <div className="flex shrink-0 gap-4 font-mono text-xs text-(--muted)">
                  <a
                    href={lib.github}
                    target="_blank"
                    rel="noopener"
                    onClick={() =>
                      track("projeto_aberto", { projeto: lib.slug, destino: "github" })
                    }
                    className="hover:text-(--fg)"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={lib.npm}
                    target="_blank"
                    rel="noopener"
                    onClick={() => track("projeto_aberto", { projeto: lib.slug, destino: "npm" })}
                    className="hover:text-(--fg)"
                  >
                    npm ↗
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-(--line) py-16 sm:py-24">
          <div className="mb-8 flex items-end justify-between gap-6">
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Do blog
            </h2>
            <a href="/blog/" className="text-sm font-medium text-(--muted) hover:text-(--fg)">
              Todos os posts →
            </a>
          </div>
          <PostList posts={POSTS.slice(0, 3)} />
        </section>

        <Contact />
      </main>

      <footer className="flex flex-col gap-2 border-t border-(--line) py-8 text-sm text-(--muted) sm:flex-row sm:justify-between">
        <span suppressHydrationWarning>© {new Date().getFullYear()} Rafael Franco</span>
        <span className="flex gap-5">
          <a href="mailto:oi@rfoel.dev" className="hover:text-(--fg)">
            oi@rfoel.dev
          </a>
          <a
            href="https://github.com/rfoel"
            target="_blank"
            rel="noopener"
            onClick={() => track("github_aberto", { origem: "rodape" })}
            className="hover:text-(--fg)"
          >
            github.com/rfoel
          </a>
        </span>
      </footer>
    </div>
  );
}

// As cores do projeto viram variáveis de CSS: o painel e o cartão usam as dele, não as do portfolio
function themeStyle({ theme }: Project) {
  return {
    "--p-bg": theme.bg,
    "--p-fg": theme.fg,
    "--p-muted": theme.muted,
    "--p-accent": theme.accent,
    "--p-line": theme.line,
  } as CSSProperties;
}

function ProjectLinks({ project }: { project: Project }) {
  return project.links.map((link) => (
    <a
      key={link.href}
      href={link.href}
      target="_blank"
      rel="noopener"
      onClick={() =>
        track("projeto_aberto", { projeto: project.slug, destino: destination(link.href) })
      }
      className="inline-flex items-center gap-1 font-medium underline decoration-(--p-accent) decoration-2 underline-offset-4 hover:text-(--p-accent)"
    >
      {link.label}
      <span aria-hidden>↗</span>
    </a>
  ));
}

function ProjectPanel({ project, index }: { project: Project; index: number }) {
  const style = themeStyle(project);

  return (
    <article
      id={project.slug}
      style={style}
      className="group grid scroll-mt-6 overflow-hidden rounded-3xl bg-(--p-bg) text-(--p-fg) ring-1 ring-(--p-line) lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
    >
      <div className="flex flex-col gap-6 p-6 sm:p-10">
        <div className="flex items-center gap-3 font-mono text-xs tracking-wide text-(--p-muted) uppercase">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span className="h-px w-6 bg-(--p-line)" />
          <span>{project.kind}</span>
        </div>

        <div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            <a
              href={project.url}
              target="_blank"
              rel="noopener"
              onClick={() => track("projeto_aberto", { projeto: project.slug, destino: "site" })}
              className="hover:text-(--p-accent)"
            >
              {project.name}
            </a>
          </h2>
          <p className="mt-2 text-lg font-medium text-pretty">{project.tagline}</p>
        </div>

        <p className="text-pretty text-(--p-muted)">{project.description}</p>

        <ul className="flex flex-col gap-2">
          {project.highlights.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-(--p-accent)" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full px-3 py-1 font-mono text-xs ring-1 ring-(--p-line)"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-2">
          <ProjectLinks project={project} />
        </div>
      </div>

      <div className="order-first flex items-center p-4 pb-0 sm:p-8 sm:pb-0 lg:order-none lg:p-8 lg:pl-0">
        <figure className="w-full overflow-hidden rounded-xl bg-white shadow-2xl ring-1 shadow-black/25 ring-(--p-line) transition duration-500 ease-out group-hover:-translate-y-1">
          <div className="flex h-7 items-center gap-1.5 border-b border-black/10 bg-neutral-100 px-3 sm:h-8">
            <span className="size-2.5 rounded-full bg-neutral-300" />
            <span className="size-2.5 rounded-full bg-neutral-300" />
            <span className="size-2.5 rounded-full bg-neutral-300" />
            <span className="mx-auto rounded-md bg-white px-3 font-mono text-[11px] text-neutral-500 ring-1 ring-black/5">
              {new URL(project.url).host}
            </span>
            <span className="w-[42px]" />
          </div>
          <img
            src={`/projects/${project.slug}.webp`}
            srcSet={`/projects/${project.slug}-600.webp 600w, /projects/${project.slug}.webp 1200w`}
            sizes="(min-width: 1152px) 600px, (min-width: 1024px) 52vw, 100vw"
            alt={project.image.alt}
            width={1200}
            height={800}
            loading={index === 0 ? "eager" : "lazy"}
            className="block w-full"
          />
        </figure>
      </div>
    </article>
  );
}

// Projeto pessoal: cartão menor, com a imagem sem a moldura de navegador (são apps e telas soltas)
function PersonalCard({ project }: { project: Project }) {
  return (
    <article
      id={project.slug}
      style={themeStyle(project)}
      className="group flex scroll-mt-6 flex-col overflow-hidden rounded-3xl bg-(--p-bg) text-(--p-fg) ring-1 ring-(--p-line)"
    >
      <div className="p-3 pb-0">
        <img
          src={`/projects/${project.slug}-600.webp`}
          srcSet={`/projects/${project.slug}-600.webp 600w, /projects/${project.slug}.webp 1200w`}
          sizes="(min-width: 1152px) 360px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
          alt={project.image.alt}
          width={1200}
          height={800}
          loading="lazy"
          className="block w-full rounded-2xl ring-1 ring-(--p-line) transition duration-500 ease-out group-hover:-translate-y-1"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <span className="font-mono text-xs tracking-wide text-(--p-muted) uppercase">
          {project.kind}
        </span>
        <h3 className="font-display text-2xl font-extrabold tracking-tight">
          <a
            href={project.url}
            target="_blank"
            rel="noopener"
            onClick={() =>
              track("projeto_aberto", { projeto: project.slug, destino: destination(project.url) })
            }
            className="hover:text-(--p-accent)"
          >
            {project.name}
          </a>
        </h3>
        <p className="font-medium text-pretty">{project.tagline}</p>
        <p className="text-sm text-pretty text-(--p-muted)">{project.description}</p>
        <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
