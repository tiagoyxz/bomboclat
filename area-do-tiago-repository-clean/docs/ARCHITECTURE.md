# Arquitetura

## Visão geral

A aplicação é uma PWA estática. Não utiliza framework, backend ou base de dados externa.

## Ficheiros principais

### `index.html`

Contém a estrutura base da interface e os pontos de montagem da aplicação.

### `assets/css/app.css`

Contém:

- Variáveis de design
- Layout de desktop
- Navegação mobile
- Tema escuro
- Cartões
- Modais
- Kanban
- Temporizador de foco
- Estatísticas
- Responsividade

### `assets/js/app.js`

Contém:

- Estado global
- Persistência no `localStorage`
- Renderização de páginas
- Criação e edição de tarefas
- Subtarefas
- Pastas
- Objetivos
- Finanças
- Notas
- Lembretes
- Pesquisa
- Kanban
- Temporizador
- Estatísticas
- Exportação e importação

### `service-worker.js`

Guarda os ficheiros essenciais em cache para funcionamento offline.

### `manifest.webmanifest`

Define o comportamento de instalação da PWA.

## Dados

Os dados são guardados no navegador. A estrutura inclui:

- `tasks`
- `folders`
- `goals`
- `notes`
- `finance`
- `reminders`
- `settings`
- `focus`

## Limitações atuais

- Não existe autenticação
- Não existe sincronização entre dispositivos
- Não existe backend
- Os anexos ainda não são persistidos
- O drag and drop do Kanban é otimizado sobretudo para desktop

## Próximos passos recomendados

1. Migrar dados para IndexedDB.
2. Adicionar sincronização opcional.
3. Criar autenticação.
4. Adicionar projetos independentes.
5. Melhorar drag and drop no mobile.
6. Adicionar notificações push reais.
