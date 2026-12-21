# Painel de Distribuição - Gabinete 24

Painel web para distribuir processos entre assessores do Gabinete 24, com filas por competência, previsão da próxima distribuição e histórico consultável.

## Acesso

O painel está publicado no GitHub Pages:

https://solucoessustentaveistjpb-alt.github.io/distribuicao_gab24/

Abra o endereço no navegador. Não há instalação nem servidor próprio: a página carrega `index.html` e bibliotecas externas (Tailwind CSS, Lucide, Chart.js e SheetJS).

## Principais funcionalidades

- **Data base da distribuição:** define a data usada nos novos lançamentos.
- **Processo único:** informa o número do processo, escolhe a fila/competência e clica em **Distribuir**.
- **Distribuição em lote:** cola um número por linha ou importa planilha `.csv`, `.xlsx` ou `.xls` (números lidos da coluna C) e clica em **Distribuir Lote**. Se houver números já presentes no histórico, o painel pergunta se deve cancelar, distribuir só os novos ou distribuir todos.
- **Filas / competências:** 3ª Câmara Cível Especializada, Liminar, Seção Especializada Cível e Órgão Especial ou Pleno.
- **Regras de fila:** rodízio entre assessores ativos; regra 3/4 para parte da equipe; exclusões em algumas competências; compensação (fila VIP) após retificação ou remoção por impedimento/decisão.
- **Status dos assessores:** lista na barra lateral, com ativação/desativação e abertura dos processos de cada assessor.
- **Previsão:** cartões com o próximo assessor de cada fila.
- **Volume atual:** gráfico de barras com a quantidade de processos no recorte filtrado.
- **Histórico:** busca por processo ou assessor, filtros de dia/mês/ano e abas por fila. É possível copiar o número, abrir o PJe, retificar a distribuição ou remover o registro (erro de lançamento ou compensação VIP).
- **Exportação CSV:** disponível no nível Administrador, com filtro por período e assessores (**Exportar Distribuídos por Data**).
- **Nível de uso:** o botão da barra lateral alterna entre Administrador e Usuário. No nível Usuário, a distribuição em lote, a exportação CSV e a ativação de assessores ficam bloqueadas. Essa troca é apenas de interface, sem login.
- **Zerar histórico e filas:** apaga o histórico visível e restaura assessores e filas ao estado inicial.

## Como usar

1. Abra o painel e confira a **Data Base da Distribuição**.
2. Escolha **Processo Único** ou **Distribuição em Lote**.
3. Informe o(s) número(s), selecione a fila e confirme a distribuição.
4. Acompanhe a previsão das filas, o gráfico de volume e o histórico.
5. Use busca e filtros para localizar lançamentos.
6. Antes de limpar o navegador ou trocar de computador, salve um backup.

## Dados, backup e importação

Os dados ficam no `localStorage` do navegador, na chave `gab24_dist_v4` (assessores, filas e histórico). Não há banco no servidor nem sincronização automática entre máquinas.

- **Salvar Backup (.gab24):** gera um arquivo JSON com assessores, filas e o histórico da data base selecionada.
- **Importar / Mesclar:** aceita `.gab24` ou `.json`. Inclui no histórico os registros cujo identificador ainda não existe e, se o arquivo trouxer assessores e filas, substitui esses dois conjuntos pelos do arquivo.
- **Exportar Distribuídos por Data:** gera um CSV do período e dos assessores escolhidos. Esse arquivo serve para consulta; a restauração do painel usa o backup `.gab24`/`.json`.

Limpar os dados do site no navegador apaga o histórico local. Guarde o arquivo de backup em local seguro.

## Estrutura do repositório

| Arquivo | Função |
| --- | --- |
| `index.html` | Interface e lógica do painel |
| `README.md` | Esta documentação |
| `.github/workflows/static.yml` | Publicação automática no GitHub Pages |
| `.nojekyll` | Evita o processamento Jekyll no GitHub Pages |

## Como atualizar

1. Altere os arquivos necessários em uma branch.
2. Abra um Pull Request para a `main`.
3. Depois da mesclagem na `main`, o workflow publica o conteúdo no GitHub Pages.

O endereço publicado permanece o mesmo após cada atualização.
