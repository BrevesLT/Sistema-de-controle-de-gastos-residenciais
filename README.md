# Sistema-de-controle-de-gastos-residenciais


## Sobre o projeto
Neste projeto, construí um sistema de gerenciamento financeiro pessoal para cadastro de pessoas e controle de transações (receitas e despesas). O projeto conta com uma API construída do zero no ecossistema .NET e uma interface moderna e responsiva.

## Tecnologias utilizadas
### Back-end
* C# / .NET Core (Web API): Construção dos endpoints RESTful.
* Entity Framework Core: ORM para persistência e manipulação dos dados.
* SQLite: Banco de dados relacional leve em arquivo (`controle_gastos.db`).
### Front-end
* React (com TypeScript): Construção de componentes tipados, seguros e eficientes.
* Axios: Cliente HTTP para consumo da API.
* CSS3

## Funcionalidades
1. Cadastro de Pessoas: Permite cadastrar, gerenciar e deletar pessoas do banco de dados.
2. Cadastro de Transações: Vincula movimentações financeiras a uma pessoa específica. Permite cadastro e listagem de tais transações:
    * Receita: Entradas financeiras.
    * Despesa: Saídas financeiras.
3. Consulta de Relatório e Resumo: Lista todas as pessoas cadastradas, exibindo o total de receitas, despesas e o saldo final de cada uma ou total.
4.  Visualização em Cards: A listagem de transações utiliza um layout adaptável, destacando visualmente receitas (verde) e despesas (vermelho).
5.  Validação de Maioridade: Menores de 18 anos possuem restrição e **não podem** ter transações do tipo Receita cadastradas.
6.  Cascade Delete: Ao remover uma pessoa do sistema, todas as suas transações vinculadas são automaticamente limpas, mantendo a integridade do banco de dados.

## Estrutura do Banco de Dados (Modelos)

* **Pessoa**
    * `Id` (int - Chave Primária)
    * `Nome` (string)
    * `Idade` (int)

* **Transacao**
    * `Id` (int - Chave Primária)
    * `Descricao` (string)
    * `Valor` (decimal)
    * `Tipo` (Enum/String: `Receita` ou `Despesa`)
    * `PessoaId` (int - Chave Estrangeira com Cascade Delete)

## Como rodar
  ### Pré-requisitos
  * [.NET SDK](https://dotnet.microsoft.com/download) instalado.
  * [Node.js](https://nodejs.org/) instalado.


  ### 1. Configurando o Backend

  1.  Navegue até a pasta do projeto backend:
      ```bash
      cd ControleGastos.API
      ```
  2.  Rode o comando para garantir a criação automática do banco de dados e das tabelas (SQLite):
      ```bash
      dotnet ef database update
      ```
  3.  Inicie o servidor da API:
      ```bash
      dotnet run
      ```
  4.  A API estará disponível por padrão em `http://localhost:5231` (ou na porta configurada no seu `launchSettings.json`).

  ### 2. Configurando o Frontend

  1.  Navegue até a pasta do projeto frontend:
      ```bash
      cd controle-gastos-web
      ```
  2.  Instale as dependências do projeto:
      ```bash
      npm install
      ```
  3.  Certifique-se de que a URL base no arquivo `services/api.ts` está apontando para a porta correta do seu backend.
  4.  Inicie a aplicação React:
      ```bash
      npm run dev
      ```
  5.  Abra o link fornecido no terminal, normalmente `http://localhost:5173`.

