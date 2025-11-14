import User from "../users/user";
import db from "../db/index";
import { usersTable } from "../db/schema";
import { eq } from "drizzle-orm";
import { AuthError } from "../utils/errors";
import * as jose from "jose";

export default class AuthService {
    
    async login(user: User) {
        const { name, email, password } = user.deconstruct();

        const result = await db.select({ id: usersTable.id, dbPassword: usersTable.password }).from(usersTable).where(eq(usersTable.email, email));

        const { id, dbPassword } = result[0];

        const isValid: boolean = await Bun.password.verify(password, dbPassword);

        if (!isValid) throw new AuthError("invalid credentials");

        const secret = new TextEncoder().encode(process.env.JWT);

        const token = await new jose.SignJWT({ userId: id, name, email })
            .setProtectedHeader({ alg: "HS256" })
            .setExpirationTime("2h")
            .sign(secret);

        return token;
    }
}
