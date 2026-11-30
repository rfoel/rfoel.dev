<p class="lede">Truco é um jogo de informação escondida: metade da graça está no que você não sabe. Na mesa do bar ninguém vê a mão do outro. Num jogo no computador, fazer isso direito dá mais trabalho do que parece. Hoje abri a <a href="https://retrucada.com">Retrucada</a>, truco paulista e mineiro 1 contra 1 num boteco 3D, e quero contar como ela funciona por dentro.</p>

## O jogo não entrega suas cartas

O jeito fácil de fazer um jogo de cartas online é mandar tudo para o seu navegador e só esconder a mão do adversário na tela. Aí qualquer pessoa um pouco curiosa consegue espiar.

Na Retrucada, o servidor só manda para cada jogador o que ele veria numa mesa de verdade: as próprias cartas, as que estão na mesa, os pedidos e o placar. A mão do adversário nunca sai de lá. E tem um teste automático que troca as cartas do adversário por outras e confere que o que você recebe continua igual. Se algum dia eu deixar vazar alguma coisa sem querer, o teste avisa.

## Um robô que joga sem ver suas cartas

O robô segue a mesma regra: ele não vê sua mão. Então como ele joga bem?

Ele faz o que um bom jogador faz de cabeça, só que muitas vezes:

1. Imagina 200 mãos que você poderia ter, levando em conta tudo que ele já viu (as cartas jogadas, a vira).
2. Se você pediu truco, ele acha um pouco mais provável que sua mão seja forte. Só um pouco, porque você pode estar blefando.
3. Para cada uma dessas mãos imaginadas, calcula qual seria a melhor jogada se as cartas estivessem abertas.
4. Joga a carta que se sai melhor na média. Para pedir ou aceitar truco, compara a chance de ganhar com o que está em jogo, e fica mais cuidadoso perto dos 12 tentos.

E ele também blefa de vez em quando.

São três níveis. Coloquei os robôs para jogar entre si, 200 partidas por confronto: no paulista, o médio vence o fácil 74% das vezes, e o difícil vence o médio 66%. No mineiro a diferença é menor (66% e 58%), porque as manilhas fixas deixam o jogo mais na sorte.

## Como saber que eu não roubei no embaralhar

Nas partidas que valem nota no ranking, quem dá as cartas é o servidor. Mas o servidor sou eu. Como você sabe que eu não escolhi o baralho?

É como deixar a resposta num envelope lacrado antes do jogo começar. No começo da partida, o servidor publica um código que só bate com aquele embaralhamento. No fim, ele revela o embaralhamento, e qualquer pessoa pode conferir que o código bate e refazer a partida inteira, carta por carta. Se eu trocasse o baralho no meio, o código deixaria de bater.

No **circuito do dia**, todo mundo recebe as mesmas cartas, uma tentativa por dia, e dá para comparar quem foi mais longe. Para ninguém espiar as cartas antes, o replay só sai depois que o dia acaba.

## A campanha

Além da mesa, tem uma campanha: você atravessa 9 botecos em três bairros da cidade, e o terceiro de cada bairro é um chefe. Cada adversário tem uma **manha** que muda uma regra. O Seu Zé sempre pede truco quando tem manilha. A Dona Cida esconde a vira. O Juca nunca corre. A primeira derrota de cada bairro vai pro **fiado**, e você joga o mesmo boteco de novo; a segunda acaba com a campanha. Quem fecha os 9 entra na Madrugada: botecos sem fim, para ver até onde vai.

Entre um boteco e outro tem a **vendinha**, onde você gasta tampinhas em:

- **amuletos**, que mudam regras a seu favor: a fitinha faz as cangadas serem suas, o olho grego mostra a carta mais fraca do adversário, a arruda faz correr nunca custar mais que o valor da mão;
- **mexidas no baralho**, que vai com você de boteco em boteco: marcar uma carta (você reconhece pelas costas quando ela está com o adversário), benzer (na sua mão, ela ganha os empates), trocar o naipe (pode virar manilha) ou tirar carta.

## Inteligências artificiais na mesa

Também dá para colocar uma IA, como o Claude, para jogar contra o robô, contra pessoas ou contra outras IAs. Cada modelo tem sua nota no ranking. A IA recebe exatamente o que você receberia, então também não vê sua mão. Quero descobrir qual delas blefa melhor.

---

Dá para jogar sem conta contra o robô em [retrucada.com](https://retrucada.com). Feedback é muito bem-vindo, principalmente sobre o robô: ele blefa demais? De menos?

E aí, vai querer truco?
