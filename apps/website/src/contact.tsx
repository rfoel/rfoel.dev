import { useEffect } from "react";
import { track } from "./pegada.ts";

// O formulário é o do Pegada (f.js), aberto dentro do #pegada-contato, com as cores e a fonte do
// site (variáveis em index.css). A cada envio o f.js dispara "pegada:sent"; daí sai o evento.
const FALLBACK =
  '<p class="pegada-contato-fallback">O formulário não carregou. Me escreve em <a href="mailto:oi@rfoel.dev">oi@rfoel.dev</a>.</p>';

export function Contact() {
  useEffect(() => {
    const sent = (event: Event) => {
      const { email } = (event as CustomEvent<{ email: boolean }>).detail ?? {};
      track("contato_enviado", { com_email: Boolean(email) });
    };
    window.addEventListener("pegada:sent", sent);
    return () => window.removeEventListener("pegada:sent", sent);
  }, []);

  return (
    <section
      id="contato"
      className="grid scroll-mt-6 gap-8 border-t border-(--line) py-16 sm:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12"
    >
      <div>
        <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
          Bora conversar?
        </h2>
        <p className="mt-4 max-w-md text-lg text-pretty text-(--muted)">
          Não estou disponível para trabalhos agora, mas topo conversar sobre projetos que você quer
          tirar do papel. Escreve aqui que a mensagem chega direto para mim.
        </p>
      </div>

      {/* O f.js põe o formulário aqui dentro: o React não mexe no conteúdo (innerHTML), nem na hidratação.
          O aviso some quando o formulário aparece (index.css); fica se um bloqueador barrar o f.js. */}
      <div
        id="pegada-contato"
        className="pegada-contato"
        dangerouslySetInnerHTML={{ __html: FALLBACK }}
        suppressHydrationWarning
      />
    </section>
  );
}
