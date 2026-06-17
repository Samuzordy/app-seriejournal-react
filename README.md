# Série Journal

**Aluno:** Samuel Faria
**Disciplina:** Desenvolvimento de Sistemas Front-End

## Introdução

O Série Journal é uma aplicação web desenvolvida em React para gerenciamento de séries assistidas.

O projeto foi desenvolvido para a disciplina de Desenvolvimento Sistemas Front-End, com o objetivo de aplicar conceitos de criação de interfaces, componentização, navegação entre páginas, consumo de API REST, requisições HTTP com Axios, estilização com biblioteca de UI e testes automatizados.

A aplicação permite cadastrar, visualizar, editar e excluir séries assistidas, utilizando dados provenientes da API `serieJournal-api`.

---

## Como executar o projeto

### 1. Instalar as dependências do Frontend

Abra o terminal na pasta raiz do projeto React e execute:

npm install

### 2. Executar o Frontend

npm run dev

Após a execução, o Vite exibirá um endereço semelhante a:

http://localhost:5173

Abra esse endereço no navegador para visualizar a aplicação.

---

## Como executar a API

Este projeto utiliza a API `serieJournal-api`, disponibilizada pela disciplina.

### 1. Acessar a pasta da API

No terminal, entre na pasta da API:

cd DesenvolvimentoFrontend/serieJournal-api

ou, caso a pasta esteja em outro local:

cd serieJournal-api

### 2. Instalar as dependências da API

npm install

### 3. Executar a API

npm start

A API ficará disponível em:

http://localhost:5000

Endpoint principal utilizado pelo projeto:

http://localhost:5000/series

---

## Como executar os testes

O projeto utiliza Vitest e Testing Library para testes automatizados.

Para executar os testes, utilize:

npm run test

Resultado esperado:

Test Files  3 passed
Tests       3 passed

Foram implementados testes para verificar a renderização das páginas e da navegação principal.

---

## Resultado esperado da aplicação

### Página Inicial

![alt text](image.png)

Tela de recepção do usuário, apresentando o projeto Série Journal e sua finalidade.

### Página Sobre

<img width="1918" height="917" alt="image-1" src="https://github.com/user-attachments/assets/e4c483ea-1a74-4142-9220-e787e1226d11" />

Tela informativa contendo uma breve explicação sobre o objetivo do projeto e as funcionalidades disponíveis.

### Página Cadastro

<img width="1915" height="914" alt="image-2" src="https://github.com/user-attachments/assets/1bee232c-aba3-491a-a5d9-8bb904cc99af" />

Tela contendo um formulário para cadastro de novas séries.

Campos do formulário:

* Título
* Número de temporadas
* Data de lançamento
* Diretor
* Produtora
* Categoria
* Data em que assistiu

Após o envio do formulário, os dados são enviados para a API através de uma requisição POST.

### Página Lista de Séries

<img width="1916" height="916" alt="image-3" src="https://github.com/user-attachments/assets/7e93596d-acb1-4a4e-9852-ee6d0ab61495" />

Tela responsável por exibir as séries cadastradas na API.

As séries são exibidas em formato de cards, utilizando Bootstrap para estilização.

Cada card apresenta as informações da série e disponibiliza botões para:

* Editar
* Excluir

### Página Editar

<img width="1916" height="915" alt="image-4" src="https://github.com/user-attachments/assets/dfa4e800-48b4-40fc-8da7-5b79486e3d7a" />

Tela responsável por editar os dados de uma série já cadastrada.

Ao acessar a página de edição, a aplicação busca os dados da série pelo ID através da API e preenche o formulário automaticamente.

Após salvar as alterações, os dados são atualizados na API através de uma requisição PUT.

---

## Tecnologias utilizadas

* React
* Vite
* React Router DOM
* Axios
* Bootstrap
* Vitest
* Testing Library
* JavaScript
* HTML
* CSS

---

## Estrutura do projeto

src/
├── assets/
│   └── fundo-background.png
│
├── components/
│   └── NavBar/
│       └── NavBar.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── Sobre.jsx
│   ├── Cadastro.jsx
│   ├── Listagem.jsx
│   └── Editar.jsx
│
├── tests/
│   ├── Home.test.jsx
│   ├── Sobre.test.jsx
│   └── NavBar.test.jsx
│
├── App.jsx
├── App.css
├── index.css
├── main.jsx
└── setupTests.js

---

## Componentes

### NavBar

Localização:

src/components/NavBar/NavBar.jsx

Descrição:

Componente responsável pela navegação principal da aplicação.

Utiliza `Link` do React Router DOM para permitir a navegação entre as páginas:

* Home
* Sobre
* Cadastro
* Séries

A barra de navegação foi estilizada com Bootstrap.

---

## Páginas

### Home

Localização:

src/pages/Home.jsx

Descrição:

Página inicial da aplicação. Apresenta uma mensagem de boas-vindas e informa que o sistema permite gerenciar séries assistidas de forma simples e intuitiva.

---

### Sobre

Localização:

src/pages/Sobre.jsx

Descrição:

Página informativa sobre o projeto. Explica que o Série Journal foi desenvolvido com React para a disciplina de Sistemas Front-End e apresenta as funcionalidades disponíveis no sistema.

---

### Cadastro

Localização:

src/pages/Cadastro.jsx

Descrição:

Página responsável pelo cadastro de novas séries.

Principais responsabilidades:

* Controlar os dados digitados no formulário com `useState`
* Enviar os dados para a API utilizando Axios
* Realizar uma requisição POST para cadastrar uma nova série
* Redirecionar o usuário para a página de listagem após o cadastro

Endpoint utilizado:

POST http://localhost:5000/series

Campos enviados para a API:

title
seasons
releaseDate
director
production
category
watchedAt

---

### Listagem

Localização:

src/pages/Listagem.jsx

Descrição:

Página responsável por listar todas as séries cadastradas.

Principais responsabilidades:

* Buscar as séries da API utilizando Axios
* Renderizar os dados recebidos em cards
* Disponibilizar ação de edição
* Disponibilizar ação de exclusão
* Atualizar a listagem após a exclusão de uma série

Endpoints utilizados:

GET http://localhost:5000/series
DELETE http://localhost:5000/series/:id

---

### Editar

Localização:

src/pages/Editar.jsx

Descrição:

Página responsável pela edição de uma série cadastrada.

Principais responsabilidades:

* Obter o ID da série pela URL utilizando `useParams`
* Buscar os dados da série selecionada na API
* Preencher o formulário com os dados retornados
* Enviar os dados atualizados para a API utilizando Axios
* Redirecionar o usuário para a listagem após salvar as alterações

Endpoints utilizados:

GET http://localhost:5000/series/:id
PUT http://localhost:5000/series

---

## Estrutura de dados da API

A API retorna e recebe os dados das séries no seguinte formato:

{
  "id": 1,
  "title": "Breaking Bad",
  "seasons": 5,
  "releaseDate": "2008-01-20",
  "director": "Vince Gilligan",
  "production": "AMC",
  "category": "Drama/Crime",
  "watchedAt": "2023-03-10"
}

Descrição dos campos:

* `id`: identificador da série
* `title`: título da série
* `seasons`: número de temporadas
* `releaseDate`: data de lançamento
* `director`: diretor ou responsável pela criação
* `production`: produtora
* `category`: categoria ou gênero
* `watchedAt`: data em que a série foi assistida

---

## Funcionalidades implementadas

### Cadastro de séries

Permite cadastrar novas séries através de um formulário e salvar os dados na API.

### Listagem de séries

Exibe todas as séries cadastradas na API.

### Edição de séries

Permite alterar os dados de uma série já cadastrada.

### Exclusão de séries

Permite remover uma série da API.

### Navegação entre páginas

A aplicação utiliza React Router DOM para navegação entre as telas.

### Estilização com Bootstrap

A interface utiliza Bootstrap para estilização da navegação, formulários, botões e cards.

### Testes automatizados

Foram implementados testes utilizando Vitest e Testing Library para validar a renderização de páginas e da navegação.

---

## Decisões de desenvolvimento

Durante o desenvolvimento do projeto, foram adotadas as seguintes decisões:

* Reaproveitamento da estrutura criada na Fase 1 do projeto.
* Substituição dos dados mockados locais pelo consumo da API REST fornecida.
* Utilização do Axios para centralizar e simplificar as requisições HTTP.
* Utilização do React Router DOM para manter a navegação entre páginas.
* Utilização do Bootstrap para acelerar a estilização e melhorar a aparência da interface.
* Organização do projeto em pastas separadas para componentes, páginas, arquivos estáticos e testes.
* Implementação dos testes com Vitest e Testing Library por serem ferramentas compatíveis com projetos criados com Vite.
* Exibição das séries em cards para melhorar a visualização das informações.
* Remoção da utilização do arquivo `mockSeries.js` após a migração completa para a API.

---

## Rotas da aplicação

/           Página Inicial
/sobre      Página Sobre
/cadastro   Página de Cadastro
/series     Página de Listagem
/editar/:id Página de Edição

---

## Rotas da API utilizadas

GET    http://localhost:5000/series
GET    http://localhost:5000/series/:id
POST   http://localhost:5000/series
PUT    http://localhost:5000/series
DELETE http://localhost:5000/series/:id

---

## Testes implementados

### Home.test.jsx

Verifica se a página inicial renderiza corretamente.

### Sobre.test.jsx

Verifica se a página Sobre renderiza corretamente.

### NavBar.test.jsx

Verifica se a barra de navegação exibe o link principal esperado.

---

## Conclusão

O projeto Série Journal implementa uma aplicação React integrada a uma API REST, permitindo o gerenciamento completo de séries assistidas.

Foram aplicados conceitos de componentização, rotas, consumo de API, requisições HTTP, estilização com biblioteca de UI e testes automatizados.

Por fim, acredito que este projeto foi uma experiência enriquecedora e desafiadora, permitindo aplicar na prática conceitos fundamentais de desenvolvimento Front-End, integração com APIs REST, componentização, roteamento e testes automatizados, contribuindo significativamente para meu aprendizado e evolução na área.
