<p class="lede">Os Honda de 1992 a 1995 têm uma injeção eletrônica que conversa, mas quase ninguém escuta. Com um adaptador Bluetooth barato no conector de diagnóstico, o Dash92 transforma o iPhone num painel digital: conta-giros, velocidade, temperatura, consumo, códigos de falha e viagens gravadas com GPS. Desenvolvi e testei num Civic EG com motor D16Y8, e o código está aberto no GitHub.</p>

![O Dash92 no iPhone, deitado e em pé: conta-giros com o VTEC aceso, velocímetro, temperatura do motor, nível de combustível e a luz da injeção no meio](/blog/dash92/telas.webp)

As capturas são do modo demo do app, com dados simulados.

## OBD1, antes do padrão

Carro novo tem OBD2: um conector padrão e um protocolo que qualquer leitor barato entende. Os Honda do começo dos anos 90 vieram antes disso. Eles têm o que se chama de OBD1, e cada fabricante fazia o seu.

O da Honda é simples e meio cru. A ECU fala por um único fio, a linha K, e não tem uma lista de sensores para consultar. O que dá para fazer é pedir pedaços da memória dela:

```
[0x20, 0x05, endereço, quantidade, checksum]
```

E ela devolve os bytes daquele trecho da RAM. A rotação está no endereço `0x00`, a velocidade no `0x02`, os sensores a partir do `0x10`, os códigos de falha entre `0x40` e `0x5F`. Cada byte ainda precisa de uma conta para virar graus, volts ou porcentagem. O mapa inteiro da memória e as fórmulas que o app usa estão no código.

## Um fio, uma pergunta por vez

A linha K é half-duplex: um fio só, para ir e voltar. O adaptador ouve de volta o próprio comando que mandou (o eco), e só depois vem a resposta da ECU. Se o app mandar a próxima pergunta antes da resposta chegar, as duas se atropelam.

Então existe uma fila, com uma pergunta no ar de cada vez. Rotação e velocidade são lidas em toda volta, porque o ponteiro precisa ser rápido. Os outros sensores se revezam, um bloco por volta. Os códigos de falha quase nunca mudam, então são lidos de vez em quando, e assim os sensores atualizam uns 40% mais rápido.

As respostas chegam umas 15 vezes por segundo, mas redesenhar a tela a cada uma travava os menus. A tela atualiza a umas 7 vezes por segundo, que para o olho é a mesma coisa.

## Quando a ignição desliga

Essa foi a parte mais estranha. Quando você desliga a chave, o adaptador continua ligado e conectado por uns 30 minutos. Só que a linha K fica solta e o adaptador manda um zero atrás do outro.

Para o app, isso parecia o carro ligado com os números congelados. A solução tem duas partes:

- **O leitor de bytes não confia em nada.** Toda resposta válida soma zero (módulo 256) com o checksum, e só existem quatro formatos de mensagem. Qualquer coisa fora disso é ruído: o leitor joga fora um byte e tenta de novo a partir do próximo, em vez de esperar para sempre por uma mensagem que nunca vai fechar.
- **Silêncio quer dizer chave desligada.** Se nenhuma mensagem válida chega por 5 segundos, a viagem termina, mas o Bluetooth fica conectado. Quando as mensagens voltam, abre uma viagem nova.

E o app nem precisa estar aberto. O iOS guarda um pedido de conexão com o adaptador e, quando a ignição liga e o adaptador acorda, abre o app em segundo plano. A viagem é gravada com o celular no bolso.

## Consumo sem medidor de combustível

A ECU não sabe quanto combustível foi gasto. Mas ela sabe por quanto tempo abre cada bico injetor. A injeção desses Honda é sequencial: cada bico abre uma vez a cada duas voltas do motor. Com o tempo de abertura, a rotação e a vazão do bico, dá para calcular quantos mililitros passaram.

O problema é a vazão. O número de fábrica nunca bate exatamente com o bico do seu carro, gasto por 30 anos. Então o app se calibra sozinho: quando você enche o tanque até a boca e informa os litros, ele compara com o que tinha estimado desde o último tanque cheio e ajusta a vazão na metade do caminho. Só faz isso se tiver gravado pelo menos 80% dos quilômetros rodados nesse tempo, para não calibrar em cima de um buraco nos dados.

## Os códigos de falha

A luz da injeção acesa no painel do carro não diz nada além de "tem alguma coisa". No Dash92 aparece o código e o nome da peça: sensor de temperatura, sonda lambda, sensor de detonação. Dá para apagar os códigos depois do conserto, e quando existe um código, o app lê também o retrato que a ECU guardou dos sensores na hora em que a falha aconteceu.

![À esquerda, o painel com a luz da injeção acesa; à direita, a tela Check Engine com os códigos 14 (válvula da marcha lenta) e 21 (solenoide do VTEC) e, embaixo, o retrato dos sensores: 62 km/h, 88 °C, 640 mbar, 14,1 V](/blog/dash92/codigos.webp)

Um detalhe: algumas ECUs saudáveis têm bits ligados na área dos códigos de falha. Sem cuidado, o app mostraria falhas que não existem. Por isso cada família de ECU tem um perfil, com uma máscara para os bits que devem ser ignorados.

## Guardar o bruto

Cada amostra de viagem, 5 por segundo, guarda os valores já convertidos e também os bytes crus da memória da ECU. Se um dia eu descobrir que uma fórmula estava errada, dá para recalcular todas as viagens antigas. As viagens saem em CSV, em GPX (só o trajeto) ou nos dados crus.

Tudo fica no celular: sem conta, sem servidor e sem analytics.

## Para usar

Você precisa de um adaptador OBD1 com Bluetooth **BLE**, como o DX-BT04-E. O iPhone só conversa com BLE, então os adaptadores que só têm o Bluetooth clássico (SPP) não funcionam. O app não está na App Store: para instalar, precisa de um Mac com Xcode e de um iPhone com iOS 26. O passo a passo está no [README](https://github.com/rfoel/dash92#building).

Outras ECUs OBD1 da Honda usam o mesmo protocolo, mas cada uma tem suas manias, então fora do D16Y8 o app ainda é experimental. Se você testar em outro carro, o menu tem um log que grava cada byte enviado e recebido: manda ele numa issue e dá para criar o perfil certo.

O código é aberto, com licença MIT: [github.com/rfoel/dash92](https://github.com/rfoel/dash92). Não é um projeto da Honda; Honda e VTEC são marcas dos donos delas.
