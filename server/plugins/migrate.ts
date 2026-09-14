import { migrate } from 'drizzle-orm/postgres-js/migrator'
import { useDb } from '../db/client'

/**
 * Aplica las migraciones al arrancar, solo en produccion.
 *
 * En el plan gratuito de Render no hay consola para correr un comando a mano, y
 * un despliegue con la base sin migrar deja la app rota. Migrar al arrancar es
 * lo unico que funciona ahi. En desarrollo se corre `pnpm db:migrate` a mano;
 * migrar en cada recarga del dev server seria ruido.
 *
 * Con una sola instancia (plan free de Render) esto es seguro.
 */
export default defineNitroPlugin(async () => {
  // `import.meta.dev` y no `import.meta.env.PROD`: la segunda no existe en el
  // build de Nitro y la condicion se resolveria en tiempo de compilacion,
  // eliminando el plugin entero como codigo muerto.
  if (import.meta.dev) return

  const config = useRuntimeConfig()
  if (!config.databaseUrl) {
    console.error('[migrate] falta DATABASE_URL: la aplicacion va a fallar')
    return
  }

  try {
    await migrate(useDb(), { migrationsFolder: './server/db/migrations' })
    console.log('[migrate] migraciones al dia')
  } catch (e) {
    console.error('[migrate] fallaron las migraciones', e)
    // No se relanza: un fallo aqui deja la app arriba para poder leer el log.
    // Si tumbara el proceso, Render reintentaria en bucle sin dejar rastro.
  }
})
