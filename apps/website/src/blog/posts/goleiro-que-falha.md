<p class="lede">O goleiro do Bola FC, meu jogo de futebol no navegador, nunca saía do gol. Ficava plantado na linha e defendia quase tudo, até rebote. Troquei por uma rede neural que aprendeu com os goleiros da Copa de 2022 onde ficar, e acertei o reflexo dele para falhar como eles: agora entram 33% dos chutes no gol. Na Copa, entraram 35%.</p>

<video src="/blog/goleiro-que-falha/goleiro.mp4" poster="/blog/goleiro-que-falha/goleiro.webp" autoplay loop muted playsinline aria-label="O mesmo passe nas costas da zaga, duas vezes. Em cima, o goleiro antigo espera perto da linha e leva o gol. Embaixo, o goleiro novo já está adiantado, sai e fica com a bola."></video>

Este lance eu escolhi a dedo: é um em que sair do gol resolve. Montei 1.600 parecidos, com um passe nas costas da zaga, e o goleiro novo ficou com a bola em 685, contra 547 do antigo. Mas os dois levaram quase o mesmo tanto de gols: 328 e 319. Sair também tem risco. Goleiro que sai às vezes chega atrasado, e foi isso que eu quis pôr no jogo.

## Primeiro, medir o futebol

A PFF tem os dados de posição dos 64 jogos da Copa de 2022: onde estava cada jogador e a bola, várias vezes por segundo. Escrevi para eles, e eles deixaram usar no jogo.

Antes de treinar qualquer coisa, medi a Copa e o jogo com as mesmas contas. O pique e a força do chute já eram de futebol de verdade. O resto, não:

|                           | Copa     | Bola FC, antes |
| ------------------------- | -------- | -------------- |
| Velocidade média          | 2,4 m/s  | 4,4 m/s        |
| Tempo andando             | 48%      | 14%            |
| Arranque mais forte (p99) | 3,6 m/s² | 11,7 m/s²      |
| Profundidade do time      | 32 m     | 46 m           |
| Marcador de quem passa    | a 4,0 m  | a 1,3 m        |

Era um jogo em que todo mundo corria o tempo todo, arrancava como moto e marcava colado.

Então a física mudou primeiro: o corpo ganhou peso, e a bola ganhou resistência do ar e curva de verdade. Depois congelei tudo. Se a física muda, a rede desaprende, porque ela aprendeu a jogar naquele mundo.

## Uma rede para dez jogadores

A IA antiga eram regras escritas à mão. A nova é uma rede de 32 mil números, igual para os dez jogadores de linha. Cada um olha o campo do lugar dele e decide, 10 vezes por segundo: correr para onde, ir na bola, dar carrinho, driblar, chutar, ou para quem tocar.

Com o [truco](/blog/rede-neural-do-zero/), a rede aprendeu do zero. No futebol, preferi não começar do nada:

1. **Aprender o lugar.** Uma rede ainda menor, de 9 mil números, viu os jogos da Copa e aprendeu para onde vai quem está sem a bola.
2. **Copiar.** A IA antiga, já com esse posicionamento, jogou 560 partidas, e a rede nova aprendeu a imitá-la.
3. **Jogar.** Foi mais de 1h40 jogando contra as IAs antigas e contra versões dela mesma, mais de 10 mil partidas, num Mac.

No passo 3, ela ganha pontos por gol e um pouquinho por avançar com a bola. E paga por três coisas: perder a bola, correr à toa e se afastar do que aprendeu na imitação. Numa versão sem o custo por correr, ela jogava bem, mas corria demais.

Deu certo: em 512 partidas contra a IA antiga, foram **345 vitórias, 156 empates e 11 derrotas**. E o time passou a andar 42% do tempo, bem mais perto dos 48% da Copa.

Os níveis do jogo saem daí. O fácil é a rede que só imitou. O difícil é a que jogou. O médio é uma mistura dos números das duas.

## O goleiro

Com o time pronto, o goleiro ficou sendo o pior em campo. Com a bola a uns 30 metros, os da Copa ficam a 3,6 m da linha. O meu ficava a 1 m.

Ele ganhou uma rede só dele, de 10,7 mil números, que decide três coisas: onde ficar, quando sair e para quem repor. Primeiro copiou um professor, feito com a posição típica dos goleiros da Copa e regras simples para sair. Depois jogou 45 minutos.

O mergulho e o reflexo não são da rede. Os dados só dizem onde o goleiro estava, sem braços nem corpo, então não havia o que copiar. Essa parte continua sendo código, e o tempo de reação foi acertado na mão, comparando com a Copa:

| Chutes no gol que entram | Copa    | Goleiro antigo | Goleiro novo |
| ------------------------ | ------- | -------------- | ------------ |
| De menos de 11 m         | 52%     | 39%            | 44%          |
| De 11 a 18 m             | 23%     | 21%            | 31%          |
| De 18 a 25 m             | 14%     | 18%            | 19%          |
| De mais longe            | 12%     | 11%            | 28%          |
| No rebote                | 46%     | 37%            | 61%          |
| **Todos**                | **35%** | **23%**        | **33%**      |

O problema mais engraçado veio logo que ele começou a jogar adiantado: a bola passava por cima. Ele ficava olhando, e metade dos chutes de longe entrava. Precisei ensinar, com código mesmo, que nessa hora se corre para trás.

## O que ainda não é futebol

- **O total engana.** Os 33% estão perto dos 35% da Copa, mas a conta fecha por dentro de outro jeito: chute de longe e rebote entram mais do que deviam, e chute de perto, menos.
- **Ele se adianta demais.** Com a bola a uns 30 metros, fica a 6,6 m da linha, quase o dobro dos goleiros da Copa.
- **Chuta-se muito.** Na última medição, antes do goleiro novo, eram 1,85 finalizações por minuto de bola em jogo, contra 0,40 na Copa. Parte disso é bom: uma partida dura poucos minutos.
- **IA não é gente.** Todos os números são de IA contra IA. Você chuta diferente dela.

## Para jogar

O jogo está em [bolafc.com](https://bolafc.com), de graça e sem cadastro. O nível da rede acompanha a dificuldade que você escolhe, e os seus companheiros jogam sempre no médio.

## Para quem programa

A rede roda em JavaScript puro, sem biblioteca. Os pesos dos três níveis e do goleiro ocupam uns 290 KB antes de comprimir. Se eles não baixarem, ou se o aparelho for lento demais, entra a IA antiga.

O que mais ajudou foi separar a partida da tela. Ela roda inteira no Node, sem desenhar nada, e a mesma semente dá sempre o mesmo jogo. Sem isso não haveria como jogar 10 mil partidas num treino, nem como comparar dois goleiros nos mesmos 1.600 lances.

As redes estão no Hugging Face, com licença MIT: [rfoel/bolafc](https://huggingface.co/rfoel/bolafc). São os pesos do jogo e o código para carregar em PyTorch. O simulador e os dados da Copa não vão junto.

_2022 FIFA World Cup Tracking Dataset, provided by PFF._
