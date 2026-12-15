import http from 'node:http'
import { randomUUID } from 'node:crypto'
import { Database } from './database.js'
import { json } from './middlewares/json.js'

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

// Inicializa a camada de armazenamento e persistência dos dados.
const database = new Database()

const server = http.createServer(async (req, res) => {
  const { method, url } = req

  // Consome a stream, interpreta o JSON e disponibiliza
  // os dados em req.body antes da execução das rotas.
  await json(req, res)

  // GET /users - Recupera os usuários armazenados.
  if (method === 'GET' && url === '/users') {
    const users = database.select('users')

    return res.end(JSON.stringify(users))
  }

  // POST /users - Cadastra um novo usuário.
  if (method === 'POST' && url === '/users') {
    const { name, email } = req.body

    const user = {
      id: randomUUID(),
      name,
      email,
    }

    // Insere o usuário em memória e aciona a persistência em disco.
    database.insert('users', user)

    return res.writeHead(201).end()
  }

  // Retorna HTTP 404 quando a rota não existe.
  return res.writeHead(404).end()
})

server.listen(3333)