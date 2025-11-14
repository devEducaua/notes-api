import { Hono, Context } from "hono";
import UserService from "./userService";
import User from "./user";

const cont = new Hono();
const service = new UserService();

cont.get("/", async (c: Context) => {
    const result = await service.getAll();
    return c.json({ data: result });
})

cont.get("/:id", async (c: Context) => {
    const id = c.req.param("id");
    const result = await service.getOne(Number(id));
    return c.json(result);
})

cont.post("/", async (c: Context) => {
    const { name, email, password } = await c.req.json();

    const userObj = new User(name, email, password);

    await service.create(userObj);

    c.status(201);
    return c.json({ user: "created" });
})

cont.put("/:id", async (c: Context) => {
    const id = c.req.param("id");
    const { name, email, password } = await c.req.json();

    const userObj = new User(name, email, password);

    await service.update(userObj, Number(id));

    return c.json({ user: "updated" });
})

cont.delete("/:id", async (c: Context) => {
    const id = c.req.param("id");

    await service.delete(Number(id));

    c.status(204);
    return c.json({ user: "deleted" });
})

export default cont;
