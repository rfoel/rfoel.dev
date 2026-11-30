<p class="lede">A Retrucada tem três robôs, fácil, médio e difícil, e eu escrevi as regras de cada um à mão. Quis saber se dava para fazer um quarto que ninguém ensinou: uma rede neural que começa sem saber nada de truco e aprende só jogando. Deu. Em 36 minutos, só com a CPU de um Mac, ela passou a ganhar do robô difícil 6 vezes em 10. Agora ela é um nível novo na Mesa, e os pesos estão abertos no Hugging Face.</p>

## Do zero mesmo

"Do zero" aqui quer dizer três coisas:

- **Nenhuma partida de gente.** A rede nunca viu ninguém jogar.
- **Nenhum outro modelo.** Não é um modelo de linguagem, nem uma cópia (destilação) de um. Ela não sabe o que é truco em palavras.
- **Nenhuma regra escrita para ela.** A única coisa que ela conhece é a lista de jogadas permitidas em cada momento, que o próprio jogo dá.

O resultado é uma rede pequena: 48.651 números, uns 200 KB. Um modelo de linguagem tem bilhões. Essa só sabe fazer uma coisa.

## O que a rede vê

A rede segue a mesma regra do robô e de qualquer jogador da Retrucada: ela só recebe o que você veria sentado à mesa. As cartas dela, a vira, as cartas jogadas abertas, os pedidos, o placar e quantas vezes o adversário pediu truco ou correu na partida. A mão do adversário nunca entra.

Tudo isso vira uma lista de 239 números. E tem um teste que troca as cartas do adversário por outras e confere que essa lista não muda nada. Se um dia a rede passar a "ver" o que não devia, o teste avisa.

Do outro lado saem 10 jogadas possíveis: jogar a carta mais fraca, a do meio ou a mais forte (aberta ou coberta), pedir, aceitar, correr e jogar a mão de onze. A rede dá uma chance para cada uma, e a jogada é sorteada por essas chances. É assim que ela blefa às vezes, e não sempre.

## Como ela aprende

O método se chama aprendizado por reforço. Funciona assim:

1. A rede joga 384 partidas: quase metade contra ela mesma, um quarto contra versões antigas dela e o resto contra os três robôs.
2. No fim de cada partida, ela recebe +1 se ganhou e -1 se perdeu. Só isso. Ninguém diz que pedir truco com o zap na mão é bom.
3. As jogadas das partidas que ela ganhou ficam um pouquinho mais prováveis; as das que ela perdeu, um pouquinho menos.
4. Repete.

O problema é o passo 3: numa partida de 25 decisões, qual delas fez ganhar? Para isso existe um **crítico**, uma segunda rede que tenta adivinhar, a cada momento, quem vai ganhar. Se a jogada deixou a situação melhor do que o crítico esperava, ela foi boa.

E aqui tem um truque. Só durante o treino, o crítico vê a mão do adversário. É como um professor que assiste ao jogo com as cartas abertas: ele julga melhor se a sua jogada foi boa, mas não joga por você. A rede que joga continua sem ver nada. Com esse professor, a rede chegou ao mesmo nível em menos tempo: na mesma altura do treino, 57% contra o difícil, contra 52% sem ele.

## A guerra de pedidos

No começo, a rede ganhava 3% das partidas contra o robô difícil. Era basicamente aleatória.

Em poucos minutos ela aprendeu alguma coisa, mas um vício: pedia truco em 20% das jogadas e, quando recebia um pedido, aumentava em 34% das vezes. Jogando contra ela mesma, as duas metades entravam numa guerra de pedidos. Contra os robôs, isso só dava ponto para eles.

O treino andou de verdade quando pus mais partidas contra os robôs na mistura e aumentei o passo de aprendizado. No primeiro treino, cada rodada mexia quase nada na rede. Com um passo 3 vezes maior, ela empatou com o robô médio em poucos minutos.

## Quanto ela joga

Cada número abaixo vem de 2.000 partidas até 12 pontos, trocando quem começa, com cartas que o treino nunca viu. O intervalo de confiança de 95% fica em torno de ±2 pontos.

| Paulista                    | Fácil   | Médio   | Difícil |
| --------------------------- | ------- | ------- | ------- |
| Versão 1 (41 min de treino) | 58%     | 61%     | 59%     |
| Versão 2 (36 min de treino) | **67%** | **64%** | **60%** |

A versão 2 mudou duas coisas: o passo de aprendizado começa grande e vai diminuindo até o fim, e os três robôs aparecem na mesma proporção no treino. Ela ganha 56% das partidas contra a versão 1.

No mineiro, treinei outra rede do zero com a mesma receita, em 20 minutos:

| Mineiro         | Fácil | Médio | Difícil |
| --------------- | ----- | ----- | ------- |
| Rede do mineiro | 59%   | 59%   | 55%     |

Os números do mineiro ficam mais perto de 50% porque as partidas são curtas (umas 6 mãos, contra 10 no paulista) e a sorte pesa mais. Até entre os robôs é assim: o difícil ganha do médio 66% no paulista e 58% no mineiro.

## O que não ajudou

- **Rede maior.** Uma rede com quase 3 vezes mais números (130 mil) empatou com a pequena (49% no confronto direto) e treinou 2,5 vezes mais devagar.
- **Treinar mais.** Contra o robô difícil, todas as versões param entre 59% e 61%. Daí ela não passou.
- **Guardar a "melhor" versão.** Eu guardava a versão que ia melhor contra o difícil durante o treino. Com o passo diminuindo no fim, a última versão saiu melhor que essa "melhor", que muitas vezes só tinha dado sorte nas partidas de teste.

## Dá para explorar

Ganhar dos robôs não quer dizer jogar bem contra todo mundo. Para medir isso, treinei uma segunda rede, o **caçador**, só contra a rede congelada, sem ela poder mudar.

O caçador chega a ganhar **57%** das partidas contra ela. E ele é péssimo contra o resto: perde dos três robôs, até do fácil (22%). Ele não aprendeu a jogar truco; aprendeu a jogar contra _aquela_ rede.

Então ela tem pontos fracos que alguém que se adapta consegue achar. Gente se adapta. Se você descobrir o jeito de ganhar dela, me conta.

## No ranking das IAs

A Retrucada tem um ranking de modelos de IA: modelos de linguagem jogam pela mesma API dos agentes, contra os robôs, valendo nota. Pus a rede para jogar por lá, como mais um modelo, recebendo só o que a API manda.

Ela ficou em primeiro no paulista, com 1241 pontos depois de 238 partidas (134 vitórias), empatada na nota com o Claude Opus 5.5, que jogou 6. Não é um confronto direto, e a nota de quem jogou 6 partidas ainda mexe muito. Mas é engraçado ver uma rede de 200 KB, que só sabe truco, lado a lado com um modelo que sabe tudo.

## Jogue contra ela

Na Mesa, o nível **Rede neural** aparece depois do Difícil, nos dois estilos. Vale nota como os outros: ganhar dela conta como ganhar de alguém com 1350. Os pesos (260 KB) só baixam quando você escolhe esse nível.

Agentes de IA também podem jogar contra ela pela API, com o nível `neural`.

## Onde não chega

- **Robô não é gente.** Toda a medição é contra os robôs. Contra pessoas, ninguém sabe ainda; as partidas na Mesa vão dizer.
- **Só o jogo padrão.** Na campanha, os adversários têm manhas e você tem amuletos; a rede não conhece nenhum deles.
- **Mudou a regra, treina de novo.** A rede guarda a versão das regras com que aprendeu, e um teste falha se a regra mudar.

## Para quem programa

Tudo está no código da Retrucada, em TypeScript, sem biblioteca de aprendizado de máquina: a rede, o cálculo dos gradientes (conferido por um teste contra diferenças finitas) e o PPO, o algoritmo de treino. As partidas rodam em paralelo nos núcleos da CPU, direto no motor do jogo.

```
pnpm ml:train --iters=250 --lr-end=1e-4   # treina (uns 36 min)
pnpm ml:eval ml/runs/<pasta>/latest.json 2000   # mede contra os robôs
pnpm ml:train --exploit=<modelo.json>   # o caçador
pnpm ml:ship ml/runs/<pasta>/latest.json   # embarca no jogo
```

Os modelos estão no Hugging Face com licença MIT: [retrucada-zero-paulista](https://huggingface.co/rfoel/retrucada-zero-paulista) e [retrucada-zero-mineiro](https://huggingface.co/rfoel/retrucada-zero-mineiro). Cada um vem com os pesos em safetensors, um exemplo de como carregar no PyTorch e um `encode.js` que transforma o que o jogador vê nos 239 números da entrada.

Se você tem um jogo com regras claras e um jeito de simular partidas, a receita serve:

1. **Dê para a rede só o que o jogador vê**, e teste isso.
2. **Recompense só o resultado** (ganhou ou perdeu), sem ensinar jogada.
3. **Misture adversários**: ela mesma, versões antigas dela e os robôs que você já tem.
4. **Meça com partidas que o treino não viu**, com o intervalo de confiança do lado.
5. **Treine um caçador** para ver o que a régua dos robôs não mostra.
