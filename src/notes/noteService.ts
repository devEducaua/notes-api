import { eq } from "drizzle-orm";
import db from "../db/index";
import { notesTable } from "../db/schema";
import Note from "./note";

export default class NoteService {

    async getAll() {
        const result = await db.select().from(notesTable);
        return result;
    }

    async getOne(id: number) {
        const result = await db.select().from(notesTable).where(eq(notesTable.id, id));
        return result;
    }

    async create(note: Note) {
        const { title, body, date } = note.deconstruct();

        await db.insert(notesTable).values({ title, body, date });
    }

    async update(note: Note, id: number) {
        const { title, body, date } = note.deconstruct();

        await db.update(notesTable).set({ title, body, date }).where(eq(notesTable.id, id));
    }

    async delete(id: number) {
        await db.delete(notesTable).where(eq(notesTable.id, id));
    }
}
