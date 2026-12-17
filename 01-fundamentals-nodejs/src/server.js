import http from 'node:http'

import { json } from './middlewares/json.js'
import { extractQueryParams } from './utils/extract-query-params.js'
import { routes } from './routes.js'

// Funcionalidades da aplicação:
// - Criar usuários
// - Listar usuários
// - Editar usuários
// - Remover usuários

// HTTP:
// - Método HTTP
// - URL

// GET => Buscar um recurso do back-end
// POST => Criar um recurso no back-end
// PUT => Atualizar um recurso no back-end
// PATCH => Atualizar uma informação específica de um recurso no back-end
// DELETE => Deletar um recurso do back-end

// GET /users => Listar usuários
// POST /users => Criar um usuário

// Query Parameters: filtros, paginação e parâmetros não obrigatórios.
// Exemplo: http://localhost:3333/users?userId=1&name=Diego

// Route Parameters: identificação de um recurso específico.
// GET http://localhost:3333/users/1
// DELETE http://localhost:3333/users/1

// Request Body: envio de informações no corpo da requisição HTTP.
// POST http://localhost:3333/users

// Edição e remoção de usuários.

const server = http.createServer(async (req, res) => {
  const { method, url } = req

  // Consome a stream, interpreta o JSON e disponibiliza
  // os dados em req.body antes da execução das rotas.
  await json(req, res)

  // Localiza a rota utilizando o método HTTP e uma expressão regular.
  const route = routes.find(route => {
    return route.method === method && route.path.test(url)
  })

  if (route) {
    // Extrai os parâmetros da URL utilizando a expressão regular da rota.
    const routeParams = req.url.match(route.path)

    console.log(routeParams)

    const { query, ...params } = routeParams.groups

    req.params = params
    req.query = query ? extractQueryParams(query) : {}

    // Executa o handler responsável pelo processamento da rota.
    return route.handler(req, res)
  }

  // Retorna HTTP 404 quando a rota não existe.
  return res.writeHead(404).end()
})

server.listen(3333)