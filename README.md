# Pet shop — Diogo

Sistema de gerenciamento de pets desenvolvido com React e React Router para a atividade acadêmica de Desenvolvimento Web.

## Identificação

- **Aluno:** Diogo Antonio Ferrante
- **RA:** 26178161
- **Curso:** Análise e Desenvolvimento de Sistemas
- **Instituição:** SENAI

## Cálculos do RA

As características do projeto foram definidas conforme os cálculos do RA 26178161.

### A — Tema do projeto

Dois últimos dígitos: 61

61 % 20 = 1

Tema escolhido: Pet shop.

### B — Campo numérico

Antepenúltimo dígito: 1

Regra escolhida: campo numérico maior que zero.

Campo utilizado: idade do pet.

### C — Organização dos registros

Soma dos dígitos do RA:

2 + 6 + 1 + 7 + 8 + 1 + 6 + 1 = 32

32 % 6 = 2

Organização escolhida: cards em grade utilizando CSS Grid.

### D — Navegação

Quarto dígito contado do final: 8

8 % 4 = 0

Navegação escolhida: Navbar horizontal no topo, com links centralizados.

### Cor principal

Últimos três dígitos: 161

161 % 360 = 161

Cor escolhida: hsl(161, 60%, 35%).

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- React Router DOM
- HTML
- CSS

## Funcionalidades

- Página inicial com quantidade de pets cadastrados.
- Cadastro de novos pets.
- Validação dos campos obrigatórios.
- Validação da idade maior que zero.
- Seleção da espécie do animal.
- Visualização dos pets em cards.
- Navegação entre páginas com React Router.
- Navbar com quantidade de pets cadastrados.
- Página de erro para rotas inexistentes.

## Estrutura do projeto

```text
src/
├── components/
│   ├── Navbar.jsx
│   └── Rodape.jsx
├── pages/
│   ├── Cadastro.jsx
│   ├── Home.jsx
│   ├── NaoEncontrada.jsx
│   └── Visualizacao.jsx
├── App.jsx
├── index.css
└── main.jsx


Rotas
Rota	Descrição
/	Página inicial
/pets/novo	Cadastro de pets
/pets	Visualização dos pets
*	Página não encontrada

Testes realizados
- Acesso à página inicial.
- Navegação entre as quatro rotas.
- Cadastro de novos pets.
- Validação de campos obrigatórios.
- Validação da idade maior que zero.
- Exibição dos pets cadastrados em cards.
- Funcionamento da página não encontrada.
Como executar o projeto
Instale as dependências:
npm install


Inicie o servidor:
npm run dev


Acesse o endereço apresentado no terminal, normalmente:

http://localhost:5173/