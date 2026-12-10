<p class="lede">A Retrucada tem uma rede neural que aprendeu truco do zero, jogando contra si mesma, e ganhava do robô difícil 59 vezes em 100. Eu queria mais: que ela percebesse com quem está jogando. Quem blefa demais, quem paga tudo, quem corre de qualquer pedido. Dei a ela uma memória do adversário e montei um experimento para medir. A memória quase não fez diferença. Mas o treino que montei para ela aprender a usar a memória deixou a rede bem mais forte: agora ela ganha do difícil 66 vezes em 100.</p>

## O que a rede sabia do adversário

A [primeira rede](/blog/rede-neural-do-zero/) recebe 239 números: as cartas dela, a vira, as cartas abertas na mesa, os pedidos e o placar. Do adversário, só quatro desses números falam da partida até ali: quantas mãos já foram, se ainda são poucas, quantas vezes ele pediu e quantas vezes correu.

Fica muita coisa de fora. Ele pediu truco e depois mostrou um 4? Isso é blefe, e a rede não guarda. Ele aceita qualquer pedido? Também não.

E tem um problema maior. A rede treinava contra ela mesma, contra versões antigas dela e contra os três robôs. São poucos adversários, e todos jogam sempre do mesmo jeito. Contra uma mistura fixa de adversários, a melhor estratégia também é fixa: não adianta descobrir quem está do outro lado. Uma rede só aprende a se adaptar se se adaptar der ponto.

## Robôs com manias

O primeiro passo foi criar adversários diferentes. Peguei os robôs que o jogo já tem e dei a eles manias, sorteadas a cada partida:

- **Blefa:** pede truco mesmo sem mão.
- **Paga tudo:** aceita o pedido quando o robô correria.
- **Corre fácil:** corre quando o robô aceitaria.
- **Não pede:** deixa de pedir quando o robô pediria.
- **Cobre carta:** joga a carta virada quando podia jogar aberta.

Cada mania liga ou não, com mais ou menos força, em cima do fácil, do médio ou do difícil. Metade das partidas do treino passou a ser contra esses robôs. Para medir, separei cinco robôs de manias fixas que o treino nunca enfrenta: o blefador, o pagador, o medroso, o quieto (quase nunca pede) e o maluco (blefa, paga e cobre).

## Uma memória para cada mão

O segundo passo foi a memória. Cada mão que termina vira uma lista de 124 números com o que o adversário fez nela: em que rodada pediu e até onde, se aceitou ou correu, a força das cartas que mostrou, se cobriu carta, quem levou a mão.

Uma rede pequena, o codificador, resume cada mão em 32 números. A média dos resumos de todas as mãos da partida entra na rede principal, junto com os 239 números de sempre. A média ignora a ordem das mãos, mas a ordem quase não importa aqui, e assim o cálculo continua simples.

A memória segue a regra de toda a Retrucada: só entra o que você veria sentado à mesa. Carta que o adversário cobriu fica sem valor. Um teste troca as cartas da mão dele por outras e confere que a memória não muda.

Antes de treinar, a rede com memória começa idêntica à rede do jogo: os pesos novos começam quase em zero, e um teste confere que, com a memória vazia, ela joga exatamente igual.

## O experimento

Para saber o que vem da memória e o que vem dos robôs com manias, treinei duas redes com a mesma receita, a mesma semente e o mesmo número de partidas:

- **Com memória:** a rede nova.
- **Controle:** a mesma coisa, sem a memória.

As duas partiram da rede que estava no jogo e treinaram 200 rodadas de 384 partidas. Depois, cada uma jogou 1.000 partidas contra cada adversário, sempre com cartas que o treino não viu. E mais uma medida: a rede com memória jogando com a memória zerada. Se ela usa a memória, tem que piorar sem ela.

| Paulista, 1.000 partidas cada | Fácil   | Médio   | Difícil | Blefador | Medroso | Quieto  |
| ----------------------------- | ------- | ------- | ------- | -------- | ------- | ------- |
| Rede de antes                 | 64%     | 60%     | 59%     | 65%      | 65%     | 54%     |
| Controle, sem memória         | **72%** | 66%     | 66%     | 70%      | 71%     | 61%     |
| Com memória                   | 68%     | **68%** | **68%** | **72%**  | **74%** | **65%** |
| Com memória zerada            | 71%     | 66%     | 68%     | 70%      | 74%     | 63%     |

Cada número tem uns 3 pontos de margem para cima ou para baixo.

O salto grande está entre a primeira e a segunda linha: **o controle, sem memória nenhuma, ganhou de 6 a 8 pontos em quase tudo.** Contra o difícil, de 59% para 66%. Isso veio só de treinar contra adversários variados.

A memória acrescentou de 0 a 3 pontos, quase dentro da margem, e perdeu 3 contra o fácil. E zerar a memória quase não mudou nada: a rede aprendeu a usá-la só um pouquinho.

## O que não ajudou

- **Obrigar a rede a ler o estilo.** No treino, eu sei as manias de verdade de cada robô. Então dei ao codificador uma tarefa extra: adivinhar, pela memória, quais manias o adversário tem. O erro dessa adivinhação caiu pela metade, então o codificador aprendeu a ler o estilo. Mas a rede principal não aproveitou, e o resultado ficou igual ou pior que o controle.
- **A memória contra o caçador.** O caçador é uma rede treinada só contra uma rede congelada, para achar os pontos fracos dela. Ele ganha uns 60% tanto da rede com memória quanto do controle. A memória não deixou a rede mais difícil de explorar.

Por que a memória rende tão pouco? Minha leitura: uma partida de truco tem umas 10 mãos. É pouco para descobrir o estilo de alguém e ainda lucrar com isso antes de a partida acabar. E os robôs com manias continuam sendo o robô de sempre por baixo; talvez a melhor resposta a eles não mude tanto.

## O que foi para o jogo

Foi o controle: a rede sem memória, treinada contra os robôs com manias. Ela é mais forte e não muda nada no jeito de rodar no navegador. Treinei a mesma receita para o mineiro. Cada número abaixo vem de 2.000 partidas:

|          | Fácil | Médio | Difícil | Rede de antes |
| -------- | ----- | ----- | ------- | ------------- |
| Paulista | 72%   | 68%   | 66%     | 56%           |
| Mineiro  | 60%   | 62%   | 61%     | 54%           |

Contra o difícil, o paulista foi de 59% para 66% e o mineiro de 54% para 61%. O treino levou 28 minutos no paulista e 18 no mineiro, na CPU de um Mac.

A nota do nível **Rede neural** na Mesa subiu de 1350 para 1390: ganhar dela agora vale como ganhar de alguém com 1390. E as estratégias fixas que uso para procurar furos (pedir truco sempre, aceitar sempre, correr sempre, nunca pedir) quase sempre ganham dela menos do que ganhavam da rede de antes.

## No meio do caminho, um bug no robô difícil

Enquanto a rede treinava, joguei contra o robô difícil e vi uma coisa estranha. Na última rodada, eu abri com o zap, a carta mais forte do jogo. O robô tinha uma carta só, que não ganhava do zap de jeito nenhum. E ele pediu nove.

Não era um erro de conta: era um blefe. O difícil blefa de vez em quando, e isso é bom. Mas blefe só funciona se o outro pode achar que vai perder. Com o zap na mesa, eu sabia que ia ganhar. Nunca ia correr. O blefe só aumentava o que o robô perdia.

Agora nenhum robô pede quando a carta aberta do adversário ganha de qualquer carta que ele possa ter e essa rodada decide a mão. O blefe continua valendo quando o adversário não tem como saber: se você abriu um rei e o robô tem um 4, ele ainda pode pedir. Um teste monta o caso do zap na mesa: falha com o robô antigo e passa com o novo.

## O próximo passo

Se a memória dentro de uma partida é curta demais, o caminho é lembrar entre partidas: a rede começar uma partida já sabendo como você costuma jogar. Para isso não bastam robôs com manias; precisa de partidas de gente. A Retrucada já guarda as partidas da Mesa, sem nome, conta ou e-mail, justamente para treinar a rede. Quando tiver partidas suficientes, é o próximo experimento.

## Para quem programa

Tudo está no código da Retrucada, em TypeScript, sem biblioteca de aprendizado de máquina. O experimento fica em `ml/adapt/`:

```
pnpm tsx ml/adapt/train.ts --iters=200 --lr-end=1e-4                 # com memória
pnpm tsx ml/adapt/train.ts --iters=200 --lr-end=1e-4 --memory=off    # controle
pnpm tsx ml/adapt/eval.ts shipped:paulista <modelos...> --blind --curve
```

O gradiente do codificador passa pela média até cada mão, e um teste confere ele contra diferenças finitas, como o da rede principal. O crítico do treino, a rede que só existe para julgar as jogadas, vê também as manias de verdade do robô adversário, além da mão dele.

Os modelos novos estão no Hugging Face, versão 3, com licença MIT: [retrucada-zero-paulista](https://huggingface.co/rfoel/retrucada-zero-paulista) e [retrucada-zero-mineiro](https://huggingface.co/rfoel/retrucada-zero-mineiro).

O que levo desse experimento:

1. **Sempre treine um controle.** Sem ele, eu teria dito que a memória deu 9 pontos contra o difícil. Ela deu uns 2; o resto veio dos adversários novos.
2. **Meça a rede com a memória zerada.** É o jeito mais barato de saber se ela usa o que você deu a ela.
3. **Variedade de adversários vale muito.** Foi a parte mais simples do experimento e a que mais rendeu.
