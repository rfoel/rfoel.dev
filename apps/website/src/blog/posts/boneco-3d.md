<p class="lede">O run, meu diário de corridas, agora também monta treino de força sem equipamento, junto com as corridas, e manda para o Garmin. Para mostrar como se faz cada exercício, não usei vídeo: cada um tem um boneco 3D animado, que dá para girar e ver de qualquer lado.</p>

<video src="/blog/boneco-3d/agachamento.mp4" poster="/blog/boneco-3d/agachamento.webp" autoplay loop muted playsinline aria-label="O agachamento no run: um boneco cinza num fundo branco desce e sobe sem parar enquanto a câmera gira em volta dele, com os botões de velocidade e de pausa embaixo."></video>

## O treino de força

O plano do run é montado pelo Claude, pelo MCP. Ele lê as minhas corridas, o estado de treino que o Garmin calcula e as minhas zonas, e cria cada treino, que vai para o relógio como treino estruturado.

Agora existe um tipo novo de treino: força. Flexão, core, glúteo e perna, em casa, sem nada. São 57 exercícios numa lista fechada, e o treinador só pode receitar o que está nela. Cada exercício tem o nome dele no catálogo do Garmin, então o relógio mostra "Agachamento" na tela e conta as repetições sozinho.

O treinador também tem regras de onde encaixar a força: duas ou três sessões por semana, de 20 a 35 minutos, no mesmo dia de um treino forte (depois dele) ou num dia leve, e nunca na véspera de longão ou de tiro. Os exercícios com salto, como burpee e agachamento com salto, ficam longe dos treinos principais e somem nos últimos 10 dias antes da prova.

Quando o relógio grava uma atividade de força naquele dia, o treino do plano fica marcado como feito.

## O problema dos vídeos

Sempre odiei app de academia com vídeo. Cada exercício tem um vídeo gravado num dia diferente, com uma pessoa diferente, de um ângulo diferente, numa velocidade diferente. E sempre tem aquele exercício que ficou sem vídeo nenhum, justamente o que você não sabe fazer.

O Garmin tem animação dos exercícios no relógio, mas só para treinos criados no app dele. Treino que chega pela API, como os do run, vai sem animação. Então a primeira versão mandava um texto curto de como fazer (aparece no relógio como nota do passo) e um link para uma busca no YouTube. Era exatamente o que eu odeio: cada exercício abria uma busca, cada busca trazia vídeos de gente diferente, e escolher qual seguir era problema seu.

## Um boneco para todos

Então cada exercício virou uma animação 3D, com o mesmo boneco cinza, a mesma luz, o mesmo chão e os mesmos controles. Dá para girar com o dedo ou o mouse, aproximar, pausar e mudar a velocidade de 0,5× a 2×. Ver uma flexão de lado e depois de frente mostra coisa que nenhum vídeo de um ângulo só mostra.

E não tem exercício sem animação. A lista do treinador e a lista de animações são a mesma: se um exercício entra no catálogo, entra com boneco. No plano, cada passo do treino tem uma miniatura do movimento, e tocar nela abre o 3D.

![Grade com as miniaturas dos 57 exercícios: o mesmo boneco cinza em agachamento, flexão, prancha, afundo, ponte, polichinelo, alongamentos e outros, alguns apoiados numa parede, num degrau ou num banco.](/blog/boneco-3d/exercicios.webp)

## Animação escrita em código

Não animei nada com o mouse. O boneco é o Y Bot do Mixamo, e as animações saem de um script Python que roda o Blender sem abrir a janela.

Cada exercício é uma função do tempo. Ela recebe um número de 0 a 1, o ponto do ciclo, e devolve a pose: onde fica o quadril e para onde o corpo está virado, onde ficam as mãos e os pés, e quanto gira cada osso do resto do corpo. No agachamento, o quadril desce 42 cm e vai 16 cm para trás, o tronco inclina 32° e os braços sobem para a frente, tudo seguindo uma curva que desce e sobe suave.

As mãos e os pés usam cinemática inversa: o script diz onde a mão precisa estar, e o Blender calcula como dobrar o cotovelo e o ombro para chegar lá. É isso que mantém a mão parada no chão numa flexão enquanto o corpo sobe e desce, ou o pé plantado num afundo. Depois de calcular cada quadro, o script grava só a rotação final de cada osso, então o arquivo final é uma animação comum, que qualquer visualizador 3D toca.

<video src="/blog/boneco-3d/burpee.mp4" poster="/blog/boneco-3d/burpee.webp" autoplay loop muted playsinline aria-label="O burpee no run: o boneco agacha, joga as pernas para trás até a prancha, faz uma flexão, volta e salta com os braços para cima, enquanto a câmera gira em volta."></video>

Alguns detalhes deram trabalho:

- **Dedos atravessando o chão.** Na pose de repouso, o polegar fica abaixo da palma, então em toda flexão ou prancha ele entrava no chão. Os dedos dos pés também, quando o boneco fica na ponta deles. Os dois ganharam uma pose padrão dobrada.
- **Banco, degrau e parede.** Tríceps na cadeira, flexão inclinada e cadeirinha precisam de um apoio. Os apoios estão no mesmo arquivo, e o visualizador só mostra os do exercício aberto.
- **Enquadrar.** Uma prancha é comprida e baixa, um polichinelo é alto. Antes de mostrar, o visualizador passa por oito momentos da animação, mede todo o espaço que o corpo ocupa e afasta a câmera até caber.
- **Tamanho.** Todas as animações ficam num arquivo só, que carrega uma vez. Tirando as trilhas de ossos que nunca saem do lugar, ele caiu de 5 MB para 3,3 MB.

As miniaturas saem do mesmo script: o Blender renderiza cada exercício no momento que mostra melhor o movimento, como o fundo do agachamento ou o alto da ponte.

## No iPhone

O app iOS do run mostra as mesmas miniaturas no treino do dia. Tocar numa abre o visualizador do site numa folha dentro do app, sem ir para o Safari.

## Para ver

As animações estão abertas em [run.rfoel.dev](https://run.rfoel.dev): o agachamento, por exemplo, fica em [run.rfoel.dev/exercicios/squat](https://run.rfoel.dev/exercicios/squat). O código está em [github.com/rfoel/run](https://github.com/rfoel/run), com o script do Blender em `tools/exercises/`. O arquivo do Y Bot não está no repositório: a licença do Mixamo deixa usar o modelo dentro de um app, mas não redistribuir o arquivo, então só a animação exportada vai junto.
