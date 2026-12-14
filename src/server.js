import http from 'node:http'
import { json } from './middlewares/json.js'

// - Criar usuários
// - Listagem usuários
// - Edição de usuários
// - Remoção de usuários

// - HTTP
//   - Método HTTP
//   - URL

// GET, POST, PUT, PATCH, DELETE

// GET => Buscar um recurso do back-end
// POST => Criar um recurso no back-end
// PUT => Atualizar um recurso no back-end
// PATCH => Atualizar uma informação específica de um recurso no back-end
// DELETE => Deletar um recurso do back-end

// GET /users => Buscando usuários no back-end
// POST /users => Criar um usuário no back-end

const users = []

const server = http.createServer(async (req, res) => {
  const { method, url } = req

// Middleware responsável por consumir a stream da requisição,
// reunir os buffers, interpretar o conteúdo JSON e disponibilizar
// os dados em req.body.

// O await garante que esse processamento seja concluído
// antes da execução das rotas.
await json(req, res)

  if (method === 'GET' && url === '/users') {
    return res
      .writeHead(200)
      .end(JSON.stringify(users))
  }

  if (method === 'POST' && url === '/users') {
    const { name, email } = req.body

    users.push({
      id: 1,
      name,
      email,
    })

    return res.writeHead(201).end()
  }

  return res.writeHead(404).end()
})

server.listen(3333)
