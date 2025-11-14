import { pgTable, serial, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
    id: serial().primaryKey(),
    name: varchar().notNull(),
    email: varchar().notNull().unique(),
    password: varchar().notNull(),
})

export const notesTable = pgTable("notes", {
    id: serial().primaryKey(),
    title: varchar().notNull(),
    body: varchar().notNull(),
    date: varchar().notNull()
})
