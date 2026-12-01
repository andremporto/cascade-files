# Cascade (`cascade-files`) — Especificação Inicial

Gerenciador de arquivos desktop para Ubuntu inspirado no **Finder do macOS**, com foco na navegação em **colunas em cascata (Miller Columns)**, substituindo/complementando a experiência padrão do GNOME Files (Nautilus).

## Contexto de Origem
- Pasta do projeto: `/home/andreporto/Documentos/GitHub/cascade-files`
- Conversa de origem: `conversation://8b23901f-9a1a-4b02-b574-7624c54592dc`
- Sistema alvo: Ubuntu Linux (GNOME)

## Requisitos Funcionais Iniciais (MVP)
1. **Visualização em Colunas em Cascata (Miller Columns):**
   - Clicar em uma pasta abre seu conteúdo na coluna imediatamente à direita.
   - Navegação por teclado (setas cima/baixo/esquerda/direita) e rolagem horizontal fluida quando muitas colunas estiverem abertas.
2. **Barra Lateral (Sidebar):**
   - Atalhos rápidos para `Pasta pessoal`, `Documentos`, `Downloads`, `Imagens`, `Músicas`, `Vídeos` e `Lixeira`.
3. **Painel de Pré-visualização (última coluna):**
   - Ao selecionar um arquivo, exibir metadados (nome, tamanho, tipo, data de modificação) e pré-visualização quando aplicável (imagens, texto/código).
4. **Ações Essenciais de Arquivo:**
   - Abrir arquivo com o aplicativo padrão do sistema (`xdg-open`).
   - Criar nova pasta, renomear, copiar/colar e mover para a Lixeira.
   - Busca rápida na pasta atual.
5. **Integração com Ubuntu:**
   - Atalho `.desktop` para aparecer no menu de aplicativos como **Cascade**.

## Decisões Pendentes para Iniciar a Implementação
1. **Stack tecnológica:**
   - **Opção A — Tauri ou Electron (React/HTML/CSS):** visual muito fiel ao Finder do macOS, animações fluidas e fácil estilização.
   - **Opção B — Python + GTK4 / libadwaita:** mais leve, inicialização instantânea e integração nativa com o Ubuntu/GNOME.
2. **Escopo da v1:** confirmar se o MVP acima cobre tudo o que é necessário antes de codar.
