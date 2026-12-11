<p class="lede">A Charmera é a câmera de chaveiro da Kodak: tira foto de 1440×1080 e grava vídeo. Tirar as fotos dela e pôr no iPhone deveria ser só ligar o cabo. Não é. Fiz um app iOS só para isso, e o código está aberto no GitHub.</p>

![Três telas do Charmera: a grade de fotos e vídeos separada por dia, uma foto aberta em tela cheia com a data no estilo da câmera e a grade no modo escuro durante uma importação](/blog/charmera/telas.webp)

As imagens das capturas são de teste, geradas no computador, não fotos da câmera.

## O que o app faz

1. Você liga a câmera no iPhone pelo cabo USB.
2. Abre o app, toca em **Choose Folder** e escolhe o cartão da câmera.
3. Toca em **Import**.

As fotos e os vídeos vão para o Fotos com a data em que foram tirados, separados por dia na tela do app. O que já foi importado fica marcado e nunca entra de novo. Depois disso, eles são fotos como quaisquer outras: o backup do Google Fotos sobe tudo com a data certa.

## Por que um app só para isso

A Charmera aparece no USB como um pendrive comum. Dá para abrir o cartão no app Arquivos e copiar as fotos, mas aí aparecem três manias da câmera.

**As fotos ficam soltas em `DCIM/`.** O padrão de arquivos de câmera pede uma subpasta tipo `100KODAK`, e a Charmera não cria. No Mac, o ImageCaptureCore até reconhece o cartão como uma câmera, mas não lista nenhum arquivo. Então o app não tenta tratar a Charmera como câmera: ele lê a pasta direto, pelo seletor de pastas do iOS, e guarda um bookmark dela para achar de novo na próxima vez que o cabo for ligado.

**As fotos não têm EXIF.** A única data é a do arquivo no cartão, e essa data não viaja com a foto. Copiou para outro lugar, subiu para um backup, ela se perde e a foto vai parar no dia de hoje. Na importação, o app escreve a data e a câmera (KODAK CHARMERA) no EXIF. E escreve sem recomprimir: o ImageIO copia a imagem como está e só troca os metadados, então a foto não perde nada.

**Os vídeos são AVI.** Motion JPEG, que é cada quadro um JPEG, com som PCM de 16 kHz mono. O iOS não lê AVI e o Fotos não aceita. Então o app converte cada vídeo para `.mov` com HEVC e áudio AAC, com a data e a câmera gravadas no arquivo.

## Ler AVI na mão

Como o iOS não abre AVI, o app tem um leitor próprio. AVI é um formato antigo e simples: uma lista de pedaços, cada um com um quadro de vídeo ou um bloco de áudio. O leitor anda pelo arquivo, separa os dois e entrega para o `AVAssetWriter`, que faz o `.mov`.

Três coisas deram trabalho.

**Os quadros vêm sem tabela de Huffman.** É uma convenção antiga do Motion JPEG: como toda câmera usava a mesma tabela, ela foi tirada de cada quadro para economizar espaço. O decodificador do sistema não supõe nada e recusa o quadro. O app coloca de volta a tabela padrão, a do Anexo K da especificação do JPEG, antes de decodificar.

**A câmera mente o frame rate.** O cabeçalho do AVI diz 30 quadros por segundo. A câmera grava uns 20. Confiando no cabeçalho, a imagem passava 1,5 vez mais rápido que o som: no fim do vídeo, a boca da pessoa já tinha parado e a voz continuava. A correção foi medir o frame rate contra o áudio. O áudio PCM é exato, amostra por amostra, então dá para contar quantos segundos de som existem e quantos quadros foram gravados nesse tempo. Se a conta der mais de 5% de diferença do cabeçalho, vale a conta.

**Às vezes a câmera perde um quadro.** Ela grava um pedaço de vídeo vazio no lugar. O app pula esse pedaço e deixa o quadro anterior na tela pelo tempo dele, para o resto do vídeo não adiantar.

## Importar uma vez só

O app guarda numa lista o que já importou. Assim, ligar a câmera de novo depois de mais um passeio só importa o que é novo.

O problema é o caminho contrário. Um app pode pedir para só adicionar fotos ao Fotos, sem ler a biblioteca, e o Charmera pede só isso: ele não precisa ver as suas fotos. Por isso ele não fica sabendo se você apagou alguma coisa lá. Se apagou e quer importar de novo, o menu tem uma opção para marcar tudo como não importado.

## A cara do app

O visual vem da própria câmera: o amarelo e o vermelho da Kodak, papel creme no fundo e três faixas, vermelha, laranja e amarela, atravessando a tela. As datas aparecem no formato e na cor do carimbo laranja que a Charmera grava nas fotos, `05 06 2025`. No modo escuro, o creme vira um preto quente.

## Para usar

O app não está na App Store. Para instalar, precisa de um Mac com Xcode e de um iPhone com iOS 26.5 ou mais novo: abre o projeto, troca a equipe de assinatura e roda no aparelho. O passo a passo está no [README](https://github.com/rfoel/charmera#building).

A parte que lê o cartão, o AVI e o EXIF é um pacote Swift separado, que roda e é testado no Mac, sem precisar da câmera.

O código é aberto, com licença MIT: [github.com/rfoel/charmera](https://github.com/rfoel/charmera). Não é um projeto da Kodak; Kodak e Charmera são marcas dos donos delas.
