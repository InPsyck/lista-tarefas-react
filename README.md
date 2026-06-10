# Projeto Prático Final - App de Lista de Tarefas com Tema Dinâmico

## Autor

**Thiago Guimarães Pinto**

## Descrição do Projeto

Este projeto foi desenvolvido como trabalho prático da disciplina de React. O objetivo foi criar uma aplicação de lista de tarefas utilizando React e Styled Components, permitindo ao usuário gerenciar suas tarefas de forma simples e organizada.

A aplicação possui funcionalidades para adicionar novas tarefas, marcar tarefas como concluídas, remover tarefas da lista, filtrar tarefas por status e alternar entre os temas claro e escuro.

## Tecnologias Utilizadas

* React
* Vite
* JavaScript
* Styled Components

## Funcionalidades

* Adicionar tarefas
* Marcar tarefas como concluídas
* Remover tarefas
* Filtrar tarefas por status:

  * Todas
  * Ativas
  * Concluídas
* Alternar entre tema claro e escuro

## Estrutura do Projeto

```text
src/
├── components/
│   ├── Header.jsx
│   ├── TarefaItem.jsx
│   ├── FormularioTarefa.jsx
│   └── Filtros.jsx
├── styles/
│   ├── GlobalStyle.js
│   ├── themes.js
│   └── components/
│       ├── Header.styles.js
│       └── Tarefa.styles.js
├── App.jsx
└── main.jsx
```

## Explicação dos Arquivos

### App.jsx

Arquivo principal da aplicação. Responsável pelo gerenciamento dos estados, armazenamento das tarefas, controle dos filtros e alternância de tema.

### Header.jsx

Componente responsável pelo cabeçalho da aplicação e pelo botão de troca entre tema claro e escuro.

### FormularioTarefa.jsx

Componente responsável pelo formulário utilizado para adicionar novas tarefas à lista.

### TarefaItem.jsx

Componente responsável por exibir cada tarefa individualmente, permitindo marcar como concluída ou remover a tarefa.

### Filtros.jsx

Componente responsável pelos filtros que permitem visualizar todas as tarefas, apenas as ativas ou apenas as concluídas.

### themes.js

Arquivo que define as configurações dos temas claro e escuro utilizados na aplicação.

### GlobalStyle.js

Arquivo responsável pelos estilos globais da aplicação utilizando Styled Components.

### Header.styles.js

Arquivo contendo os estilos específicos do componente Header.

### Tarefa.styles.js

Arquivo contendo os estilos relacionados aos componentes de tarefas, formulário e filtros.

## Como Executar o Projeto

1. Instale as dependências:

```bash
npm install
```

2. Execute o projeto:

```bash
npm run dev
```

3. Abra o navegador no endereço informado pelo Vite.

## Considerações Finais

Este projeto foi desenvolvido aplicando conceitos de componentização, gerenciamento de estado com React e estilização utilizando Styled Components, seguindo a estrutura proposta no enunciado da atividade.