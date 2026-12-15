import http from 'node:http'

import { json } from './middlewares/json.js'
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

//

// Query Parameters: URL Stateful => Filtros, paginação, não-obrigatórios
// Route Parameters: Identificação de recurso
// Request Body: Envio de informações de um formulário (HTTPs)

//http://localhost:3333/users?userId=1&name=Diego

// GET http://localhost:3333/users/1
// DELETE http: //localhost:3333/users/1

// POST http://localhost:3333/users

// Edição e remoção

const server = http.createServer(async (req, res) => {
  const { method, url } = req

  // Consome a stream, interpreta o JSON e disponibiliza
  // os dados em req.body antes da execução das rotas.
  await json(req, res)

  // Localiza a rota correspondente ao método HTTP e à URL.
  const route = routes.find(route => {
    return route.method === method && route.path === url
  })

  // Retorna HTTP 404 quando a rota não existe.
  if (!route) {
    return res.writeHead(404).end()
  }

  // Executa o handler responsável pelo processamento da rota.
  return route.handler(req, res)
})

server.listen(3333)