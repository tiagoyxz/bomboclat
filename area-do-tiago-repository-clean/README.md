# Área do Tiago — Clean Repository

Aplicação web pessoal para produtividade, tarefas, foco, objetivos, finanças, notas, lembretes e organização de projetos.

## Funcionalidades

- Dashboard inteligente
- Tarefas, subtarefas e prioridades
- Filtros por prioridade
- Pastas expansíveis
- Kanban com drag and drop no computador
- Temporizador de foco
- Estatísticas de execução
- Objetivos
- Calendário
- Finanças
- Notas
- Lembretes
- Pesquisa global
- Atalhos de teclado
- Tema claro, escuro e automático
- Exportação e importação de dados
- PWA instalável
- Funcionamento offline
- Interface adaptada a desktop, tablet e mobile

## Estrutura

```text
area-do-tiago-repository/
├── assets/
│   ├── css/
│   │   └── app.css
│   ├── icons/
│   │   ├── icon.svg
│   │   ├── icon-192.png
│   │   └── icon-512.png
│   └── js/
│       └── app.js
├── docs/
│   └── ARCHITECTURE.md
├── .gitignore
├── index.html
├── manifest.webmanifest
├── package.json
├── README.md
└── service-worker.js
```

## Executar com Python

```bash
python3 -m http.server 8080
```

Abre:

```text
http://localhost:8080
```

## Executar com Node.js

```bash
npm install
npm start
```

## Desenvolvimento com atualização automática

```bash
npm install
npm run dev
```

## Instalar no telemóvel

### Android / Chrome

1. Abre o site no Chrome.
2. Abre o menu.
3. Escolhe “Adicionar ao ecrã principal” ou “Instalar aplicação”.

### iPhone / Safari

1. Abre o site no Safari.
2. Carrega no botão de partilha.
3. Escolhe “Adicionar ao ecrã principal”.

## Armazenamento

Os dados são guardados no `localStorage` do navegador. Não existe conta, servidor ou sincronização cloud nesta versão.

Usa regularmente a função de exportação para criar uma cópia de segurança em JSON.

## Atalhos

- `⌘ + K` no Mac ou `Ctrl + K` no Windows: pesquisa global
- `/`: abrir comandos rápidos

## Verificação do JavaScript

```bash
npm run check
```

## Correções desta versão

- Dashboard reconstruído sem repetir as mesmas tarefas em várias secções.
- Dados de demonstração removidos em instalações novas.
- Navegação mobile simplificada.
- Cabeçalhos repetidos removidos das páginas novas.
- Meta tags duplicadas eliminadas.
- Cache da PWA atualizado.
