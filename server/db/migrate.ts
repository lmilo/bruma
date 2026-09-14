import { migrate } from 'drizzle-orm/postgres-js/migrator'
import { closeDb, useDb } from './client'

/**
 * Se corre a mano en desarrollo (`pnpm db:migrate`). En produccion migra sola
 * `server/plugins/migrate.ts` al arrancar el contenedor: en el plan gratuito de
 * Render no hay consola para correr este script a mano.
 */
await migrate(useDb(), { migrationsFolder: './server/db/migrations' })
console.log('Migraciones aplicadas')
await closeDb()
