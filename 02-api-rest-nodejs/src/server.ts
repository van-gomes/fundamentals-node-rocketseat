import { app } from './app'
import { env } from './env'

// Hook global (preHandler): executa antes do handler de cada rota,
// permitindo centralizar logs, validações e verificações de acesso.
// Quando registrado no contexto principal do Fastify, aplica-se
// a todas as rotas da aplicação, incluindo as dos plugins.
// Quando registrado dentro de um plugin, limita-se ao seu contexto.

// app.addHook('preHandler', async (request, reply) => {
//   console.log(`[${request.method}] ${request.url}`)
// })

app.listen({
  port: env.PORT,
}).then(() => {
  console.log('HTTP Server Running!')
})