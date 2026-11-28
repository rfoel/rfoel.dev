// Pegada (analytics sem cookies): o script p.js, no index.html, conta as visitas sozinho e
// expõe window.pegada.track para os eventos. O contato é o formulário do Pegada (f.js, no
// index.html), configurado lá em Formulários: chega na caixa de entrada do site, avisa por
// e-mail e dá para responder pelo painel; quem mandou vê a resposta ali mesmo.
export const PEGADA_SITE = "pplzowlv";

type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    pegada?: { track(name: string, props?: Props): void };
  }
}

// Nunca mande dados pessoais (e-mail, nome) nas props
export function track(name: string, props?: Props) {
  window.pegada?.track(name, props);
}
