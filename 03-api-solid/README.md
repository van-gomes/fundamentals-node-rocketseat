# Módulo 03 — API Node.js com SOLID

Projeto desenvolvido durante o terceiro módulo da formação de Node.js da Rocketseat.

## Sobre o projeto

Desenvolvimento de uma API REST para gerenciamento de academias e check-ins, inspirada no modelo de funcionamento do GymPass.

A aplicação permitirá o cadastro e a autenticação de usuários, a localização de academias, o registro de check-ins e o gerenciamento das atividades realizadas pelos usuários.

O projeto tem como objetivo aplicar os princípios SOLID, boas práticas de desenvolvimento back-end e organização da arquitetura de software.

## Status do projeto

🚧 Em desenvolvimento.

## Requisitos Funcionais (RF)

Os requisitos funcionais descrevem as funcionalidades que a aplicação deve disponibilizar aos usuários.

- [ ] **RF01 — Cadastro de usuário:** permitir que um usuário realize seu cadastro.
- [ ] **RF02 — Autenticação:** permitir que um usuário se autentique na aplicação.
- [ ] **RF03 — Perfil do usuário:** permitir a consulta do perfil do usuário autenticado.
- [ ] **RF04 — Quantidade de check-ins:** permitir a consulta do número de check-ins realizados pelo usuário autenticado.
- [ ] **RF05 — Histórico de check-ins:** permitir que o usuário consulte seu histórico de check-ins.
- [ ] **RF06 — Busca por proximidade:** permitir que o usuário encontre academias próximas à sua localização.
- [ ] **RF07 — Busca por nome:** permitir que o usuário encontre academias pelo nome.
- [ ] **RF08 — Registro de check-in:** permitir que o usuário realize check-in em uma academia.
- [ ] **RF09 — Validação de check-in:** permitir a validação do check-in realizado por um usuário.
- [ ] **RF10 — Cadastro de academia:** permitir o cadastro de novas academias.

## Regras de Negócio (RN)

As regras de negócio definem as condições e restrições que devem ser respeitadas durante a execução das funcionalidades da aplicação.

- [ ] **RN01 — E-mail único:** não permitir o cadastro de usuários com e-mails duplicados.
- [ ] **RN02 — Limite diário de check-ins:** não permitir que um usuário realize mais de um check-in no mesmo dia.
- [ ] **RN03 — Limite de distância:** permitir o check-in somente quando o usuário estiver a uma distância máxima de 100 metros da academia.
- [ ] **RN04 — Prazo de validação:** permitir a validação do check-in somente até 20 minutos após sua criação.
- [ ] **RN05 — Permissão para validar check-ins:** somente administradores podem validar check-ins.
- [ ] **RN06 — Permissão para cadastrar academias:** somente administradores podem cadastrar academias.

## Requisitos Não Funcionais (RNF)

Os requisitos não funcionais descrevem características técnicas e critérios de qualidade, segurança e funcionamento da aplicação.

- [ ] **RNF01 — Segurança das senhas:** armazenar as senhas dos usuários utilizando hashing seguro.
- [ ] **RNF02 — Persistência de dados:** armazenar os dados da aplicação em um banco de dados PostgreSQL.
- [ ] **RNF03 — Paginação:** disponibilizar todas as listagens de dados com 20 registros por página.
- [ ] **RNF04 — Identificação do usuário:** utilizar JWT (JSON Web Token) para identificar usuários autenticados.

## Tecnologias e ferramentas utilizadas

| Tecnologia | Finalidade |
|---|---|
| Node.js | Ambiente de execução da aplicação back-end. |
| Git | Controle de versão do código-fonte. |
| GitHub | Hospedagem e gerenciamento do repositório. |

## Conceitos e práticas de desenvolvimento

Esta seção será atualizada progressivamente conforme os conceitos forem apresentados durante o módulo.

> A documentação, os requisitos, as tecnologias e os conceitos de arquitetura serão atualizados conforme a evolução do projeto durante o módulo.