<p class="lede">A Retrucada é truco 1×1 num boteco. Na campanha, você atravessa 9 botecos e, entre um e outro, gasta tampinhas na vendinha: amuletos que mudam as regras a seu favor e mexidas no baralho. Num só dia, a vendinha mudou três vezes, e a terceira foi para desfazer o exagero da primeira. Para saber o tamanho de cada mudança, pus o robô para jogar milhares de campanhas.</p>

## A vendinha

Cada vitória paga tampinhas. Na vendinha aparecem três amuletos e duas mexidas no baralho:

- **Amuletos** ficam no bolso a campanha inteira, no máximo 5. A fitinha faz você ganhar os empates, a arruda limita o que você perde ao correr, o apito paga quando o adversário corre de um pedido seu.
- **Mexidas** mudam o baralho, que vai com você de boteco em boteco. Dá para marcar carta (você reconhece pelas costas quando ela está com o adversário), benzer (ganha os empates e nunca cai com o adversário), copiar e tirar carta.

Mexida não ocupa lugar no bolso. Guarde isso.

## O método

Para medir uma regra, o robô médio joga a campanha inteira no seu lugar. Ele compra na vendinha seguindo um roteiro simples:

- **Só amuletos:** sorteia um entre os que dá para comprar.
- **Amuletos e mexidas:** primeiro um amuleto; com o troco, uma mexida (benze a carta mais forte, copia a benzida, marca a mais forte, tira a mais fraca).

O número que importa é quantas campanhas fecham os 9 botecos. Cada configuração joga 300 campanhas, sempre com os mesmos seeds: as mesmas cartas, os mesmos adversários, a mesma vendinha. Só muda a regra.

Para achar o culpado de um efeito, desligo uma peça de cada vez: a mesma campanha sem benzer, sem marcar, sem o apito. Se o número cai, aquela peça fazia diferença.

## A história em três versões

### 0.30.0: "vendinha que vale a pena"

As mexidas eram tão fracas que ninguém comprava: das 41 compras na vendinha que o analytics registrou, só 9 eram mexidas. A simulação confirmou: comprar mexida não ajudava, talvez até atrapalhasse, porque gastava tampinhas que iam para amuletos.

Então fortaleci tudo. Marcar passou a marcar as quatro cartas do número, a carta benzida ficou sempre sua, e copiar carta entrou na vendinha.

### 0.31.0: seis amuletos novos

Trevo, balde de gelo, chapéu de palha, apito, cofrinho e pochete, para a vendinha não repetir sempre os mesmos.

### 0.34.1: "vendinha na medida"

Joguei e achei apelativo: dava para marcar e benzer sem parar, porque mexida não ocupa o bolso. A simulação mediu o tamanho do problema.

| Versão das regras       | Paulista, só amuletos | Paulista, com mexidas | Mineiro, só amuletos | Mineiro, com mexidas |
| ----------------------- | --------------------- | --------------------- | -------------------- | -------------------- |
| Antes da 0.30.0         | 19%                   | 15%                   | 8%                   | 9%                   |
| 0.30.0 (mexidas fortes) | 19%                   | **33%**               | 8%                   | **20%**              |
| 0.31.0 (amuletos novos) | 25%                   | **43%**               | 12%                  | 18%                  |
| 0.34.1 (na medida)      | 14%                   | 27%                   | 8%                   | 14%                  |

_Campanhas que fecham os 9 botecos, com o robô médio jogando por você; 300 campanhas por célula. O intervalo de confiança de 95% fica em torno de ±5 pontos._

As mexidas fortes mais que dobraram as campanhas fechadas no paulista. Os amuletos novos somaram mais um pouco por cima.

## Quem puxava o número

Com tudo da 0.31.0 ligado, desliguei uma peça de cada vez:

| Na campanha com mexidas | Paulista | Mineiro |
| ----------------------- | -------- | ------- |
| Tudo ligado             | 43%      | 18%     |
| Sem benzer              | 33%      | 14%     |
| Sem marcar              | 37%      | 17%     |
| Sem copiar              | 38%      | 14%     |

**Benzer** era o que mais pesava. Uma carta forte que nunca cai com o adversário e ainda ganha os empates vale muito num jogo de três cartas.

Nos amuletos novos, a surpresa foi o **apito**. Ele dava +1 tento sempre que o adversário corria de um pedido seu. Parece pouco, mas os robôs correm bastante, então ele quase dobrava o ganho de pedir truco. Só com amuletos, o paulista ia de 25% para 19% sem ele: todo o ganho dos amuletos novos no paulista vinha dele. No mineiro, quem mais pesava era o balde de gelo (de 12% para 9% sem ele).

## O que mudou

A 0.34.1 pôs teto nas mexidas:

- **Marcar** voltou a marcar uma carta só, até 3 por campanha.
- **Benzer** vai até 2 cartas, e a segunda custa 3 tampinhas a mais.
- A cópia de uma carta marcada ou benzida conta para o limite.
- O **apito** paga +1 tampinha por corrida, em vez de +1 tento.

Com isso, as mexidas ainda valem a compra (no paulista, de 14% para 27%), mas não decidem mais a campanha. As campanhas que já estavam em andamento continuam com as regras com que começaram: toda campanha salva guarda a versão das regras.

## A moedinha que quase não fazia nada

A moedinha da sorte dizia: "Você joga primeiro na primeira mão de cada partida." Parece vantagem, mas no truco 1×1 quem joga primeiro mostra a carta antes, e quem responde escolhe sabendo o que precisa bater.

Medi com o robô médio contra ele mesmo, 2.000 partidas para cada caso, nos dois estilos:

|          | Abre a 1ª mão | Responde na 1ª mão |
| -------- | ------------- | ------------------ |
| Paulista | 48,8%         | 51,2%              |
| Mineiro  | 49,4%         | 50,6%              |

Abrir não ajuda; se faz alguma coisa, atrapalha, e a diferença fica dentro do ruído. A moedinha custava 4 tampinhas por quase nada. Agora ela faz o adversário abrir a primeira mão, e você responde vendo a carta dele. Ainda é um amuleto fraco; fica de olho.

## Amostra pequena mente

As primeiras rodadas usaram 60 a 100 campanhas e 800 partidas. Elas acertaram a direção, mas exageraram o tamanho:

- A campanha com mexidas da 0.31.0 no paulista deu **58%** com 60 campanhas e **43%** com 300.
- A moedinha parecia custar **6 pontos** com 800 partidas; com 4.000, a diferença caiu para 1 ou 2, dentro do ruído.

Hoje cada número sai com o intervalo de confiança do lado. Diferença menor que o intervalo não decide nada.

## Onde a simulação não chega

- **Robô não é gente.** O robô provavelmente aproveita uma carta marcada pior do que você. Por isso "comprar mexida primeiro" foi _pior_ para o robô nas regras novas, enquanto eu senti o abuso jogando. A simulação mostra direções e tamanhos relativos, não a sua chance de fechar a campanha.
- **O roteiro de compra é simples.** Sorteia amuletos e segue uma ordem fixa de mexidas. Um jogador bom monta combinações que o roteiro não monta.
- **Quem achou o problema foi uma pessoa.** "Ficou apelativo" veio de jogar. A simulação mediu o tamanho e achou a causa. As duas coisas juntas funcionaram melhor que qualquer uma sozinha.

## Para quem programa

No código da Retrucada, tudo isso roda com um comando:

```
pnpm balance 300 paulista --campaign --player=medium --shop=mods --rules=7 --off=bless
```

- `--shop`: `amulets`, `mods` (amuleto primeiro) ou `mods-first`.
- `--rules`: joga numa versão antiga das regras, para comparar antes e depois.
- `--off` e `--off-charm`: mexidas e amuletos que o robô nunca compra.

São uns 4 minutos por configuração, e dá para rodar várias em paralelo. Agora toda mudança de regra da campanha passa por ele antes de sair.

Se o seu jogo tem um robô, a receita serve:

1. **Ponha o robô no lugar do jogador** e meça uma coisa só, que importe (aqui, fechar a campanha).
2. **Use os mesmos seeds** em todas as versões: só a regra muda entre uma rodada e outra.
3. **Desligue uma peça de cada vez** para achar quem causa o efeito.
4. **Rode o bastante** (aqui, 300 campanhas) e ponha o intervalo de confiança do lado de cada número.

Se você joga e algo parecer forte ou fraco demais, use o botão de feedback. Essa história toda começou com um "ficou apelativo".
