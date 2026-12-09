# Changelog

## v1.0.6 — dezembro de 2026

**Nesta versão**

- **Legendas com quebra de linha mais inteligente.** Antes o CutCake só contava as palavras (ex.: de 3 em 3). Agora:
  - **quebra a linha nas vírgulas e nos pontos**, mesmo com "Tirar a pontuação" ligado. Ex.: "Deus ouve / as nossas orações / então não deixe / de orar", em vez de "Deus ouve as / nossas orações então / não deixe de / orar";
  - **divide cada frase em linhas parecidas** (5 palavras com máximo de 3 viram 3 + 2) e quase nunca deixa uma palavra sozinha na linha;
  - **evita terminar a linha em palavra solta**, como "de", "as", "que" ou "no", passando ela para a linha de baixo.
  - O "Palavras por linha" e o "Letras por linha" continuam valendo como máximo.

**O que o CutCake faz**

- **Sincronizar**: procura alguns trechos curtos de cada clipe no áudio da referência e faz o ajuste fino, com precisão menor que 1 quadro. Se os microfones forem muito diferentes, compara pela fala. Cada vídeo anda junto com o seu áudio, e o clipe só é movido quando o selo é bom.
- **Takes**: acha o take bom dos avisos pelo gatilho falado, marca na timeline e monta os takes um em seguida do outro.
- **Colar cortes** (no Caçar): cole a mensagem com os tempos dos cortes (ex.: `23:35 - 25:15 — texto`) e o CutCake cria os marcadores de corte, pelo tempo da timeline ou do clipe, com opção de ajustar as pontas pela fala.
- **Caçar**: transcreve a pregação no próprio computador (Whisper, sem internet) e marca os trechos com mais cara de corte como marcadores com duração, com nota de 0 a 100% e o motivo (pergunta, voz forte, história...).
- **Legendar**: cria as legendas a partir da transcrição, com um áudio só (você escolhe a trilha) e linhas que quebram nas vírgulas e pontos, em **máquina de escrever** ou **subida com opacidade**, palavra por palavra ou linha por linha. Tem os botões **Upgrade para gráfico** e **Animar subida**.
- **Zoom**: zoom suave nos trechos com marcadores de zoom (marque pelos clipes selecionados ou pelo In/Out), por cima do tracking do GTA, com intensidade, rampa e foco ajustáveis.
- **Render**: manda cada marcador de corte para a fila do Media Encoder, com o preset, a pasta e o nome escolhidos (ex.: `18.10 - corte 3`), avisa se o arquivo já existir e acompanha o render até o fim.
- **Fila com progresso**, tempo estimado, sons, notificação ao terminar e barra no ícone do Premiere (Windows).
- **Configurações**: modelo da transcrição, placa de vídeo, cores dos marcadores, palavras do Caçador, gatilhos dos Takes, funções visíveis, tamanho da interface e suporte.

## v1.0.5 — dezembro de 2026

**Nesta versão**

- **Novo botão "Colar cortes" no Caçar**, para a mensagem com os cortes que chega toda semana. Cole a mensagem inteira (com título, emojis e tudo) e o CutCake cria um marcador de corte para cada linha com dois tempos, como `23:35 - 25:15 — o amor incondicional...`.
  - Antes de criar, a janela mostra o que entendeu: quantos cortes, os tempos, a duração e o texto de cada um.
  - **Considerar tempo: Timeline ou Clipe.** Timeline: 23:35 é o 23:35 da sequência. Clipe: 23:35 é o 23:35 dentro do arquivo do clipe (o selecionado ou o da trilha de áudio mais baixa), onde quer que ele esteja na timeline.
  - **Ajustar pela fala** (opcional): leva o começo e o fim de cada corte para o começo e o fim de frase mais perto (até 4 s), para não cortar no meio de uma palavra. Transcreve só uns segundos em volta de cada ponta, então é rápido.
  - Os marcadores saem na cor de corte, com o texto da mensagem no comentário, e o Render já funciona direto com eles.
- **Correção da fila do Render parada em 99%**: o Premiere nem sempre avisa quando o Media Encoder termina. Agora o CutCake também confere pelo arquivo: quando o arquivo de saída para de crescer, o corte fica pronto e aparece o "Missão cumprida".
- **"Limpar fila" sempre liberado no Render**, mesmo se a fila travar. Depois de limpar, dá para mandar outro render na hora.

**O que o CutCake faz**

- **Sincronizar**: procura alguns trechos curtos de cada clipe no áudio da referência e faz o ajuste fino, com precisão menor que 1 quadro. Se os microfones forem muito diferentes, compara pela fala. Cada vídeo anda junto com o seu áudio, e o clipe só é movido quando o selo é bom.
- **Takes**: acha o take bom dos avisos pelo gatilho falado, marca na timeline e monta os takes um em seguida do outro.
- **Colar cortes** (no Caçar): cole a mensagem com os tempos dos cortes (ex.: `23:35 - 25:15 — texto`) e o CutCake cria os marcadores de corte, pelo tempo da timeline ou do clipe, com opção de ajustar as pontas pela fala.
- **Caçar**: transcreve a pregação no próprio computador (Whisper, sem internet) e marca os trechos com mais cara de corte como marcadores com duração, com nota de 0 a 100% e o motivo (pergunta, voz forte, história...).
- **Legendar**: cria as legendas a partir da transcrição, com um áudio só (você escolhe a trilha), em **máquina de escrever** ou **subida com opacidade**, palavra por palavra ou linha por linha. Tem os botões **Upgrade para gráfico** e **Animar subida**.
- **Zoom**: zoom suave nos trechos com marcadores de zoom (marque pelos clipes selecionados ou pelo In/Out), por cima do tracking do GTA, com intensidade, rampa e foco ajustáveis.
- **Render**: manda cada marcador de corte para a fila do Media Encoder, com o preset, a pasta e o nome escolhidos (ex.: `18.10 - corte 3`), avisa se o arquivo já existir e acompanha o render até o fim.
- **Fila com progresso**, tempo estimado, sons, notificação ao terminar e barra no ícone do Premiere (Windows).
- **Configurações**: modelo da transcrição, placa de vídeo, cores dos marcadores, palavras do Caçador, gatilhos dos Takes, funções visíveis, tamanho da interface e suporte.

## v1.0.4 — outubro de 2026

**Nesta versão**

- **Correção das legendas bagunçadas**: quando dois áudios tinham a mesma fala (ex.: a mesa e a câmera), o CutCake transcrevia os dois e misturava as palavras. Saíam legendas em dobro e linhas bagunçadas. Agora:
  - cada trecho usa um áudio só (o da trilha mais baixa), e a fila mostra qual foi usado e qual ficou de fora;
  - se alguma palavra vier repetida de dois áudios, ela entra uma vez só;
  - uma legenda nunca fica por cima da outra, e cada uma tem uma linha só.
- **Campo "Áudio" em Legendar, Caçar e Takes**: escolha a trilha de áudio (A1, A2...) ou deixe no Automático, que usa os clipes selecionados ou, sem seleção, a trilha de áudio mais baixa. A escolha fica salva.
- **Upgrade para gráfico** tenta de novo de outro jeito: antes do comando, o CutCake põe o foco na timeline (o comando não achava as legendas porque o foco estava no painel). Depois ele confere se as legendas viraram gráfico e avisa se não viraram, com o passo a passo para fazer à mão.
- **"Marcar zoom" e "Marcar corte" pelos clipes selecionados**: selecione um ou mais clipes e clique. Vários clipes viram um marcador só, do começo do primeiro ao fim do último. Sem nada selecionado, o botão continua usando o In e o Out.

**O que o CutCake faz**

- **Sincronizar**: procura alguns trechos curtos de cada clipe no áudio da referência e faz o ajuste fino, com precisão menor que 1 quadro. Se os microfones forem muito diferentes, compara pela fala. Cada vídeo anda junto com o seu áudio, e o clipe só é movido quando o selo é bom.
- **Takes**: acha o take bom dos avisos pelo gatilho falado, marca na timeline e monta os takes um em seguida do outro.
- **Caçar**: transcreve a pregação no próprio computador (Whisper, sem internet) e marca os trechos com mais cara de corte como marcadores com duração, com nota de 0 a 100% e o motivo (pergunta, voz forte, história...).
- **Legendar**: cria as legendas a partir da transcrição, com um áudio só (você escolhe a trilha), em **máquina de escrever** ou **subida com opacidade**, palavra por palavra ou linha por linha. Tem os botões **Upgrade para gráfico** e **Animar subida**.
- **Zoom**: zoom suave nos trechos com marcadores de zoom (marque pelos clipes selecionados ou pelo In/Out), por cima do tracking do GTA, com intensidade, rampa e foco ajustáveis.
- **Render**: manda cada marcador de corte para a fila do Media Encoder, com o preset, a pasta e o nome escolhidos (ex.: `18.10 - corte 3`), e avisa se o arquivo já existir.
- **Fila com progresso**, tempo estimado, sons, notificação ao terminar e barra no ícone do Premiere (Windows).
- **Configurações**: modelo da transcrição, placa de vídeo, cores dos marcadores, palavras do Caçador, gatilhos dos Takes, funções visíveis, tamanho da interface e suporte.

## v1.0.3 — outubro de 2026

**Nesta versão**

- **Nova função Takes**, para os avisos gravados várias vezes. Quem grava erra, faz uma pausa e grava de novo. Quando acerta, fala um gatilho ("esse foi", "ficou bom"...). O CutCake ouve o clipe e marca o take bom como marcador azul com duração. O take bom é o último trecho de fala antes do gatilho.
  - O gatilho só vale com 1 s de silêncio antes e depois, para um "esse foi" no meio do aviso não contar. A fila mostra os gatilhos ignorados e o motivo.
  - Os gatilhos ficam em Configurações → Takes, em dois campos: "depois do take" e "antes do take" (ex.: "ação"). O "antes do take" vem vazio.
  - Em "Mais opções" dá para ajustar a pausa entre um take e outro (padrão 2 s) e a folga no começo e no fim.
  - Botão **Montagem**: cola os takes marcados um em seguida do outro, na mesma sequência, 1 minuto depois do último clipe, com todas as trilhas (câmera e mesa). O original não muda.
- **Tela inicial com 6 botões**, na ordem do trabalho: Sincronizar, Takes, Caçar, Legendar, Zoom e Render. O painel sempre abre nela. Dentro de uma função, clique no **logo** (com a setinha "<") para voltar.
  - Os botões da tela inicial mostram o progresso de quem está rodando e o resultado da última vez.
  - As funções desligadas em Configurações → Interface somem da tela inicial.
  - Com o painel estreito, os botões ficam em uma coluna.
- **Botão "Limpar fila"**: aparece quando a tarefa termina e tira a lista da tela, sem mexer na timeline.
- **A fila se limpa sozinha**: se você apagar da sequência um clipe (ou marcador) que está na fila, ele sai da lista.
- **Cor dos takes** (azul) nas Configurações, junto com as cores de corte e de zoom.

**O que o CutCake faz**

- **Sincronizar**: procura alguns trechos curtos de cada clipe no áudio da referência e faz o ajuste fino, com precisão menor que 1 quadro. Se os microfones forem muito diferentes, compara pela fala. Cada vídeo anda junto com o seu áudio, e o clipe só é movido quando o selo é bom.
- **Takes**: acha o take bom dos avisos pelo gatilho falado, marca na timeline e monta os takes um em seguida do outro.
- **Caçar**: transcreve a pregação no próprio computador (Whisper, sem internet) e marca os trechos com mais cara de corte como marcadores com duração, com nota de 0 a 100% e o motivo (pergunta, voz forte, história...).
- **Legendar**: cria as legendas a partir da transcrição em **máquina de escrever** ou **subida com opacidade**, palavra por palavra ou linha por linha. Tem os botões **Upgrade para gráfico** e **Animar subida**.
- **Zoom**: zoom suave nos trechos com marcadores de zoom, por cima do tracking do GTA, com intensidade, rampa e foco ajustáveis.
- **Render**: manda cada marcador de corte para a fila do Media Encoder, com o preset, a pasta e o nome escolhidos (ex.: `18.10 - corte 3`), e avisa se o arquivo já existir.
- **Fila com progresso**, tempo estimado, sons, notificação ao terminar e barra no ícone do Premiere (Windows).
- **Configurações**: modelo da transcrição, placa de vídeo, cores dos marcadores, palavras do Caçador, gatilhos dos Takes, funções visíveis, tamanho da interface e suporte.

## v1.0.2 — outubro de 2026

**Nesta versão**

- **Correção do Sincronizar com arquivos MXF** (e outros com várias trilhas de áudio): o CutCake ouvia só a primeira trilha, que em muitas câmeras é muda, e dizia "Não achei este áudio na referência". Agora ele mede todas as trilhas e usa a que tem som. A fila mostra a trilha usada (ex.: "trilha 2 de 4").
- **Caçar e Legendar** também passam a usar a trilha de áudio certa.
- **Aviso claro quando o clipe está mudo** em todas as trilhas.
- **Avisos no topo**: as mensagens de sucesso e de erro e o botão "Reiniciar o Premiere agora" agora aparecem logo abaixo do nome do plugin.
- As transcrições guardadas são refeitas uma vez, porque podiam ter sido feitas na trilha muda.

**O que o CutCake faz**

- **Sincronizar**: procura alguns trechos curtos de cada clipe no áudio da referência e faz o ajuste fino, com precisão menor que 1 quadro. Se os microfones forem muito diferentes, compara pela fala. Cada vídeo anda junto com o seu áudio, e o clipe só é movido quando o selo é bom.
- **Caçar**: transcreve a pregação no próprio computador (Whisper, sem internet) e marca os trechos com mais cara de corte como marcadores com duração, com nota de 0 a 100% e o motivo (pergunta, voz forte, história...).
- **Legendar**: cria as legendas a partir da transcrição em **máquina de escrever** ou **subida com opacidade**, palavra por palavra ou linha por linha. Tem os botões **Upgrade para gráfico** e **Animar subida**.
- **Zoom**: zoom suave nos trechos com marcadores de zoom, por cima do tracking do GTA, com intensidade, rampa e foco ajustáveis.
- **Render**: manda cada marcador de corte para a fila do Media Encoder, com o preset, a pasta e o nome escolhidos (ex.: `18.10 - corte 3`), e avisa se o arquivo já existir.
- **Fila com progresso**, tempo estimado, sons, notificação ao terminar e barra no ícone do Premiere (Windows).
- **Configurações**: modelo da transcrição, placa de vídeo, cores dos marcadores, palavras do Caçador, abas visíveis, tamanho da interface e suporte.

## v1.0.1 — outubro de 2026

**Nesta versão**

- **Nova aba Sincronizar**: alinha as câmeras e o áudio da mesa direto na timeline, pelo áudio, sem analisar o arquivo inteiro. Mostra um selo de confiança, avisa quando a câmera "escorrega" (drift) e tem botão **Desfazer**.
- **Correção do instalador**: a transcrição não instalava quando o computador tinha um Python novo demais (ex.: 3.15). Agora o instalador escolhe um Python compatível (3.10 a 3.13) e, se precisar, instala o 3.12 ao lado, sem mexer no que já existe.
- **Instalador com 3 opções**: Completo (Python + transcrição), Leve (só o Python e o básico do Sincronizar) ou Agora não.
- As Configurações avisam quando o Python não serve para a transcrição.

**O que o CutCake faz**

- **Sincronizar**: procura alguns trechos curtos de cada clipe no áudio da referência e faz o ajuste fino, com precisão menor que 1 quadro. Se os microfones forem muito diferentes, compara pela fala. Cada vídeo anda junto com o seu áudio, e o clipe só é movido quando o selo é bom.
- **Caçar**: transcreve a pregação no próprio computador (Whisper, sem internet) e marca os trechos com mais cara de corte como marcadores com duração, com nota de 0 a 100% e o motivo (pergunta, voz forte, história...).
- **Legendar**: cria as legendas a partir da transcrição em **máquina de escrever** ou **subida com opacidade**, palavra por palavra ou linha por linha. Tem os botões **Upgrade para gráfico** e **Animar subida**.
- **Zoom**: zoom suave nos trechos com marcadores de zoom, por cima do tracking do GTA, com intensidade, rampa e foco ajustáveis.
- **Render**: manda cada marcador de corte para a fila do Media Encoder, com o preset, a pasta e o nome escolhidos (ex.: `18.10 - corte 3`), e avisa se o arquivo já existir.
- **Fila com progresso**, tempo estimado, sons, notificação ao terminar e barra no ícone do Premiere (Windows).
- **Configurações**: modelo da transcrição, placa de vídeo, cores dos marcadores, palavras do Caçador, abas visíveis, tamanho da interface e suporte.

## v1.0.0 — outubro de 2026

- **Primeira versão do CutCake**, com quatro abas: Caçar, Legendar, Zoom e Render.
- **Caçador de trechos**: transcreve a pregação no próprio computador (Whisper, sem internet) e marca na timeline os trechos com mais cara de corte, como marcadores com duração e uma nota de 0 a 100%.
- **Legendas animadas**: cria as legendas a partir da transcrição em dois estilos, **máquina de escrever** e **subida com opacidade**, palavra por palavra ou linha por linha. Inclui o botão **Upgrade para gráfico**.
- **Zoom de ênfase**: dá um zoom suave nos trechos marcados com marcadores de zoom, por cima do tracking do GTA.
- **Render dos cortes**: manda cada marcador de corte para a fila do Media Encoder, com o preset, a pasta e o nome escolhidos (ex.: `18.10 - corte 3`).
- **Cores dos marcadores** de corte e de zoom nas Configurações.
