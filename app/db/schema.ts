import { bool } from "drizzle-orm/cockroach-core";
import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const tasksTable = sqliteTable("tasks_table",{
    id: int().primaryKey({autoIncrement: true}),
    title: text().notNull(),
    description: text().notNull(),
    is_completed: bool().notNull().default(false),
})


export type Task = typeof tasksTable.$inferSelect;
export type NewTask = typeof tasksTable.$inferInsert;