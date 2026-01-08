import Fastify from 'fastify'
import { addSecureNoteToStorage } from './functions.js'
import type { SecureNote } from './types.js'
import { NoteStorage } from './storage.js'
import cors from '@fastify/cors'

const fastify = Fastify({
  logger: true
})

await fastify.register(cors, {
  origin: 'http://localhost:5173',
})

fastify.get('/api/notes', async (request, reply) => {
    const notes = NoteStorage.instance.getNotes()
    reply.code(200).send({ notes })
})


fastify.post('/api/notes', async (request, reply) => {
    try {
        addSecureNoteToStorage(request.body as SecureNote)
        reply.code(201).send({ message: 'Note added successfully' })
    } catch (error) {
      console.log("ERROR IN POST CATCH /api/notes:", error);
        reply.code(400).send({ message: 'Failed to add note', error })
    }
})

try {
  await fastify.listen({ port: 3000 })
} catch (err) {
  fastify.log.error(err)
  process.exit(1)
}

