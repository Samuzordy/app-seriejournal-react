# Serie-Journal

Nome: Samuel David S. de Faria
Disciplina: Desenvolvimento de Sistemas Front-End

## Como executar o projeto

Entre na pasta do projeto pelo terminal:

    /cd serie-journal/

Instale as dependências:

    npm install

Inicie o projeto:

    npm run dev

Após a execução, o Vite exibirá um endereço semelhante a:

    http://localhost:5173

Abra este endereço no navegador para visualizar a aplicação.

---

## Testes

Este projeto não possui testes automatizados implementados nesta fase.

A validação foi realizada manualmente por meio da utilização das funcionalidades de cadastro, listagem, edição e exclusão de séries.

---

## Resultado esperado

### Página Inicial

![alt text](image-1.png)

### Página Sobre

![alt text](image-2.png)

### Página Cadastro

![alt text](image-3.png)

### Página Lista de Séries

![alt text](image-4.png)

### Página Editar

![alt text](image-5.png)

---

## Introdução

O Série Journal é uma aplicação desenvolvida em React com o objetivo de permitir o gerenciamento de séries assistidas.

O projeto foi criado como atividade prática da disciplina Desenvolvimento de Sistemas Front-End, aplicando conceitos fundamentais de desenvolvimento de interfaces modernas utilizando React e React Router.

O sistema implementa as quatro operações básicas de um CRUD:

* Create (Cadastrar)
* Read (Listar)
* Update (Editar)
* Delete (Excluir)

---

## Componentes

Os componentes estão localizados no diretório:

    src/components

### NavBar

Descrição:

Componente responsável pela navegação da aplicação.

Utiliza o React Router para permitir o acesso às páginas:

* Home
* Sobre
* Cadastro
* Lista de Séries

---

## Páginas

As páginas estão localizadas em:

    src/pages

### Home

Descrição:

Apresenta uma mensagem de boas-vindas ao usuário.

---

### Sobre

Descrição:

Exibe informações sobre o projeto e sua finalidade.

---

### Cadastro

Descrição:

Responsável pelo cadastro de novas séries através de um formulário.

Recebe como propriedades:

* series
* setSeries

---

### Listagem

Descrição:

Exibe todas as séries cadastradas.

Permite:

* Visualizar registros
* Editar registros
* Excluir registros

Recebe como propriedades:

* series
* setSeries

---

### Editar

Descrição:

Permite alterar os dados de uma série já cadastrada.

Recebe como propriedades:

* series
* setSeries

Utiliza:

* useParams
* useNavigate

para identificar e atualizar o registro selecionado.

---

## Estrutura de Dados

Os dados iniciais da aplicação estão definidos em:

    src/data/mockSeries.js

Este arquivo contém registros simulados utilizados para inicialização da aplicação.

---

## Decisões de Desenvolvimento

Durante esta primeira fase do projeto foram adotadas as seguintes decisões:

* Utilização do React com Vite para criação da aplicação.
* Utilização do React Router DOM para navegação entre páginas.
* Utilização do Hook useState para gerenciamento de estado.
* Utilização de dados simulados através do arquivo mockSeries.js.
* Implementação local das operações CRUD sem integração com APIs externas.
* Organização do projeto em componentes, páginas e dados para facilitar manutenção e escalabilidade.

---

## Conclusão

Este projeto permitiu a aplicação prática de conceitos fundamentais do React, incluindo componentização, gerenciamento de estado, manipulação de formulários, roteamento e  implementação de operações CRUD.

O sistema atende aos requisitos propostos para a primeira fase da atividade, mas também servindo como base para futuras evoluções nas próximas etapas do projeto.
