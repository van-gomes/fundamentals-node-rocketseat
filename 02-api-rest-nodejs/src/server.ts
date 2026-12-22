import fastify from 'fastify'
import { env } from './env'
import { transactionsRoutes } from './routes/transactions'
import cookie from '@fastify/cookie'

const app = fastify()

app.register(cookie)

// Hook global (preHandler): executa antes do handler de cada rota,
// permitindo centralizar logs, validações e verificações de acesso.
// Quando registrado no contexto principal do Fastify, aplica-se
// a todas as rotas da aplicação, incluindo as dos plugins.
// Quando registrado dentro de um plugin, limita-se ao seu contexto.

// app.addHook('preHandler', async (request, reply) => {
//   console.log(`[${request.method}] ${request.url}`)
// })

app.register(transactionsRoutes, {
  prefix: 'transactions',
})

app.listen({
  port: env.PORT,
}).then(() => {
  console.log('HTTP Server Running!')
})