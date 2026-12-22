
# Módulo 02 — Criando API REST com Node.js

Projeto desenvolvido durante o segundo módulo da formação de Node.js da Rocketseat.

## Sobre o projeto

Desenvolvimento de uma API REST para gerenciamento de transações financeiras, permitindo o registro de receitas e despesas, a consulta de transações e a obtenção do saldo da conta do usuário.

O projeto tem como objetivo aplicar os fundamentos do desenvolvimento back-end utilizando Node.js, TypeScript, Fastify e banco de dados relacional.

## Status do projeto

🚧 Em desenvolvimento.

## Requisitos Funcionais (RF)

Os requisitos funcionais descrevem as funcionalidades que a aplicação deve disponibilizar ao usuário.

- [x] **RF01 — Criar transação:** o usuário deve poder registrar uma nova transação financeira.
- [ ] **RF02 — Consultar resumo da conta:** o usuário deve poder obter o saldo resultante de suas transações.
- [x] **RF03 — Listar transações:** o usuário deve poder consultar todas as suas transações registradas.
- [x] **RF04 — Consultar transação individual:** o usuário deve poder visualizar os detalhes de uma transação específica.

## Requisitos Não Funcionais (RNF)

Os requisitos não funcionais descrevem características técnicas e critérios de qualidade relacionados ao desenvolvimento, à manutenção e ao funcionamento da aplicação.

- [x] **RNF01 — Padronização de código:** utilizar ferramentas de análise e padronização para manter a consistência do código-fonte.
- [x] **RNF02 — Configuração do ambiente:** utilizar variáveis de ambiente para gerenciar as configurações da aplicação.
- [x] **RNF03 — Persistência de dados:** utilizar um banco de dados relacional para armazenar as transações.
- [x] **RNF04 — Versionamento do banco de dados:** utilizar migrations para controlar a evolução da estrutura do banco de dados.
- [x] **RNF05 — Organização do código:** manter uma estrutura de projeto que facilite a manutenção e a evolução da aplicação.

## Regras de Negócio (RN)

As regras de negócio definem as condições e restrições que devem ser respeitadas durante a execução das funcionalidades da aplicação.

- [x] **RN01 — Transação de crédito:** uma transação do tipo crédito deve acrescentar seu valor ao saldo total da conta.
- [x] **RN02 — Transação de débito:** uma transação do tipo débito deve subtrair seu valor do saldo total da conta.
- [ ] **RN03 — Identificação do usuário:** deve ser possível identificar o usuário entre diferentes requisições HTTP.
- [ ] **RN04 — Isolamento das transações:** o usuário deve poder consultar somente as transações que ele próprio criou.

## Tecnologias e ferramentas utilizadas

| Tecnologia | Finalidade |
|---|---|
| Node.js | Ambiente de execução da aplicação back-end. |
| TypeScript | Desenvolvimento com tipagem estática. |
| Fastify | Framework para desenvolvimento da API REST. |
| Knex.js | Query Builder e gerenciamento de migrations. |
| SQLite | Banco de dados relacional. |
| SQLite3 | Driver de comunicação com o banco de dados SQLite. |
| Zod | Definição de schemas e validação de dados e variáveis de ambiente. |
| dotenv | Carregamento das variáveis de ambiente. |
| TSX | Execução de arquivos TypeScript durante o desenvolvimento. |
| ESLint | Análise e padronização do código-fonte. |
| npm | Gerenciamento de dependências e execução de scripts. |
| Git | Controle de versão do código-fonte. |
| GitHub | Hospedagem e gerenciamento do repositório. |

> A documentação, os requisitos e as tecnologias utilizadas serão atualizados progressivamente conforme a evolução do projeto durante o módulo.
