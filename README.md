# Painel de Distribuição - Gabinete 24

Painel web interno para distribuir processos entre assessores do Gabinete 24, com filas por competência, previsão da próxima distribuição e histórico consultável.

## Acesso publicado

https://solucoessustentaveistjpb-alt.github.io/distribuicao_gab24/

Abra o endereço no Chrome ou no Safari, em computador, tablet ou celular. O painel também pode ser instalado como aplicativo (PWA) e funciona offline depois da primeira visita com internet.

## Como usar

1. Abra o painel e confira a **Data Base da Distribuição**.
2. Escolha **Processo Único** ou **Distribuição em Lote**.
3. Informe o(s) número(s), selecione a fila e confirme a distribuição.
4. Acompanhe a previsão das filas, o gráfico de volume e o histórico.
5. Use busca e filtros para localizar lançamentos.
6. Antes de limpar o navegador ou trocar de aparelho, salve um backup.

No celular e no tablet, o menu lateral abre pelo botão no topo da tela. No computador, o layout permanece com a barra lateral fixa.

## Onde os dados ficam salvos

Os dados ficam somente neste navegador, no `localStorage`, nas chaves `gab24_dist_v4` (assessores, filas e histórico) e `gab24_cleared_dates`. Não há banco no servidor nem sincronização automática entre máquinas.

- **Salvar Backup (.gab24):** gera um arquivo JSON com assessores, filas e o histórico da data base selecionada.
- **Compartilhar backup:** usa o compartilhamento do aparelho quando disponível; se não houver, baixa o mesmo arquivo.
- **Importar / Mesclar:** aceita `.gab24` ou `.json`. Inclui no histórico os registros cujo identificador ainda não existe e, se o arquivo trouxer assessores e filas, substitui esses dois conjuntos pelos do arquivo.
- **Exportar Distribuídos por Data:** gera um CSV do período e dos assessores escolhidos. Esse arquivo serve para consulta; a restauração do painel usa o backup `.gab24`/`.json`.
- **PWA offline:** depois da primeira abertura online, o aplicativo instalado reabre o painel mesmo sem internet. Os lançamentos continuam gravados no navegador deste aparelho.

Limpar os dados do site no navegador apaga o histórico local. Guarde o arquivo de backup em local seguro.

## Como atualizar

1. Altere os arquivos necessários em uma branch.
2. Abra um Pull Request para a `main`.
3. Depois da mesclagem na `main`, o workflow publica o conteúdo no GitHub Pages.

O endereço publicado permanece o mesmo após cada atualização. Se o aplicativo instalado mostrar uma versão antiga, feche-o e abra de novo com internet para atualizar o cache.
