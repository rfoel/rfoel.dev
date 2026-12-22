// Um post do blog: o que listas e cabeçalhos precisam fica em posts.ts (vai para o navegador,
// porque a home mostra os últimos posts); o texto fica em posts/<slug>.md, lido só no build.
import { projectColor } from "../projects.ts";

export type ProjectId =
  | "saci"
  | "kaitenmate"
  | "retrucada"
  | "run"
  | "charmera"
  | "dash92"
  | "bolafc"
  | "rfoel";

export interface PostMeta {
  /** O endereço: /blog/<slug>/ */
  slug: string;
  /** "2026-11-04" */
  date: string;
  project: ProjectId;
  title: string;
  description: string;
  /** Onde o post saiu primeiro, se saiu em outro blog (link no fim do post) */
  original?: string;
}

// A cor de cada projeto vem de projects.ts, a mesma do sublinhado na abertura da home
export const PROJECTS: Record<ProjectId, { name: string; color: string; blog: string }> = {
  saci: { name: "saci.cc", color: projectColor("saci"), blog: "no blog do saci.cc" },
  kaitenmate: {
    name: "Kaitenmate",
    color: projectColor("kaitenmate"),
    blog: "aqui",
  },
  retrucada: { name: "Retrucada", color: projectColor("retrucada"), blog: "no blog da Retrucada" },
  run: { name: "run", color: projectColor("run"), blog: "aqui" },
  charmera: { name: "Charmera", color: projectColor("charmera"), blog: "aqui" },
  dash92: { name: "Dash92", color: projectColor("dash92"), blog: "aqui" },
  // Ainda sem painel em projects.ts: a cor é a do jogo
  bolafc: { name: "Bola FC", color: "#1fa045", blog: "aqui" },
  rfoel: { name: "rfoel.dev", color: "#78716c", blog: "aqui" },
};

const MONTHS = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];

// Sem Intl de propósito: o servidor do build e o navegador formatam igual (hidratação da home)
export function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} de ${MONTHS[month - 1]} de ${year}`;
}
