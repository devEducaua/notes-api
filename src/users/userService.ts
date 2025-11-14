import { eq } from "drizzle-orm";
import db from "../db/index";
import { usersTable } from "../db/schema";
import User from "./user";

export default class UserService {

    async getAll() {
        const result = await db.select().from(usersTable);
        return result;
    }

    async getOne(id: number) {
        const result = await db.select().from(usersTable).where(eq(usersTable.id, id));
        return result;
    }

    async create(user: User) {
        const { name, email, password } = user.deconstruct();

        const hash: string = await Bun.password.hash(password);

        await db.insert(usersTable).values({ name, email, password: hash });
    }

    async update(user: User, id: number) {
        const { name, email, password } = user.deconstruct();

        await db.update(usersTable).set({ name, email, password }).where(eq(usersTable.id, id));
    }

    async delete(id: number) {
        await db.delete(usersTable).where(eq(usersTable.id, id));
    }
}
