// Confere o que o build não confere: imagens que faltam em public/, posts sem texto, datas fora de
// ordem e projetos sem cor. Esquecer um arquivo quebra o CI em vez de ir para o ar quebrado.
import { describe, expect, test } from "vite-plus/test";
import { POSTS } from "./blog/posts.ts";
import { PROJECTS } from "./blog/types.ts";
import { openSource, personalProjects, products, projects } from "./projects.ts";

// Só os nomes dos arquivos de public/ (sem carregar nenhum) e o texto de cada post
const PUBLIC = new Set(
  Object.keys(import.meta.glob("../public/**/*")).map((f) => f.replace("../public", "")),
);
const exists = (path: string) => PUBLIC.has(path);
const TEXTS = import.meta.glob<string>("./blog/posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});
const postText = (slug: string) => TEXTS[`./blog/posts/${slug}.md`] ?? "";

describe("projetos", () => {
  test("slugs únicos, entre os projetos e as bibliotecas", () => {
    const slugs = [...projects, ...openSource].map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  test.each(projects.map((p) => [p.slug, p] as const))("%s tem as duas imagens", (slug) => {
    expect(exists(`/projects/${slug}.webp`), `${slug}.webp`).toBe(true);
    expect(exists(`/projects/${slug}-600.webp`), `${slug}-600.webp`).toBe(true);
  });

  test.each(projects.map((p) => [p.slug, p] as const))("%s tem cores válidas", (_, project) => {
    const hex = /^#(?:[0-9a-f]{6}|[0-9a-f]{8})$/i;
    expect(project.color).toMatch(hex);
    for (const color of Object.values(project.theme)) expect(color).toMatch(hex);
  });

  test("cada projeto está numa seção só", () => {
    expect(products.length + personalProjects.length).toBe(projects.length);
    expect(products.length).toBeGreaterThan(0);
  });
});

describe("posts", () => {
  test("slugs únicos", () => {
    const slugs = POSTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  test("mais novo primeiro", () => {
    const dates = POSTS.map((p) => p.date);
    expect(dates).toEqual(dates.toSorted().reverse());
  });

  test.each(POSTS.map((p) => [p.slug, p] as const))("%s", (slug, post) => {
    expect(post.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(PROJECTS[post.project], `projeto ${post.project}`).toBeDefined();

    const markdown = postText(slug);
    expect(markdown.trim().length).toBeGreaterThan(0);
    // Imagens do próprio site citadas no texto: ![…](/…) e src="/…"
    const images = [
      ...markdown.matchAll(/!\[[^\]]*\]\((\/[^)\s]+)\)/g),
      ...markdown.matchAll(/src="(\/[^"]+)"/g),
    ].map((m) => m[1]);
    for (const image of images) expect(exists(image), image).toBe(true);
  });

  test("todo texto em posts/ está na lista", () => {
    const files = Object.keys(TEXTS).map((f) => f.replace(/^\.\/blog\/posts\/|\.md$/g, ""));
    expect(files.toSorted()).toEqual(POSTS.map((p) => p.slug).toSorted());
  });
});
