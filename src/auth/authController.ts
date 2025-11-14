import { Hono, Context } from "hono";
import AuthService from "./authService";
import User from "../users/user";

const cont = new Hono();
const service = new AuthService();

cont.post("/login", async (c: Context) => {
    const { name, email, password } = await c.req.json();

    const userObj = new User(name, email, password);

    const result = await service.login(userObj);

    return c.json({ token: result });
})

export default cont;
