import { relations } from 'drizzle-orm'
import {
  boolean,
  date,
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
  varchar
} from 'drizzle-orm/pg-core'

export const planEnum = pgEnum('plan', ['free', 'pro'])
export const rolUsuarioEnum = pgEnum('rol_usuario', ['admin', 'miembro'])

export const teams = pgTable('teams', {
  id: serial('id').primaryKey(),
  nombre: varchar('nombre', { length: 120 }).notNull(),
  slug: varchar('slug', { length: 60 }).notNull(),
  plan: planEnum('plan').notNull().default('free'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
}, (t) => [uniqueIndex('teams_slug_idx').on(t.slug)])

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  teamId: integer('team_id').notNull().references(() => teams.id),
  nombre: varchar('nombre', { length: 120 }).notNull(),
  email: varchar('email', { length: 160 }).notNull(),
  passwordHash: text('password_hash').notNull(),
  rol: rolUsuarioEnum('rol').notNull(),
  // Sube con cada cambio de contrasena, para poder invalidar todas las sesiones
  // abiertas sin llevar una tabla de sesiones aparte.
  versionSesion: integer('version_sesion').notNull().default(0),
  activo: boolean('activo').notNull().default(true),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
}, (t) => [uniqueIndex('users_email_idx').on(t.email)])

export const standups = pgTable('standups', {
  id: serial('id').primaryKey(),
  teamId: integer('team_id').notNull().references(() => teams.id),
  userId: integer('user_id').notNull().references(() => users.id),
  fecha: date('fecha').notNull(),
  ayer: text('ayer').notNull(),
  hoy: text('hoy').notNull(),
  bloqueos: text('bloqueos'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
}, (t) => [
  // Un standup por persona por dia: el POST hace upsert sobre este indice.
  uniqueIndex('standups_user_fecha_idx').on(t.userId, t.fecha)
])

export const decisions = pgTable('decisions', {
  id: serial('id').primaryKey(),
  teamId: integer('team_id').notNull().references(() => teams.id),
  autorId: integer('autor_id').notNull().references(() => users.id),
  titulo: varchar('titulo', { length: 200 }).notNull(),
  contexto: text('contexto').notNull(),
  decision: text('decision').notNull(),
  tags: text('tags').array().notNull().default([]),
  fecha: date('fecha').notNull().defaultNow(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow()
})

export const standupSummaries = pgTable('standup_summaries', {
  id: serial('id').primaryKey(),
  teamId: integer('team_id').notNull().references(() => teams.id),
  fecha: date('fecha').notNull(),
  resumen: text('resumen').notNull(),
  generadoEn: timestamp('generado_en', { withTimezone: true }).notNull().defaultNow()
}, (t) => [
  // Cachea el resumen del dia: evita regenerarlo (y recobrar la llamada a la
  // API) cada vez que alguien abre el dashboard.
  uniqueIndex('standup_summaries_team_fecha_idx').on(t.teamId, t.fecha)
])

export const teamsRelations = relations(teams, ({ many }) => ({
  users: many(users),
  standups: many(standups),
  decisions: many(decisions)
}))

export const usersRelations = relations(users, ({ one, many }) => ({
  team: one(teams, { fields: [users.teamId], references: [teams.id] }),
  standups: many(standups),
  decisiones: many(decisions)
}))
