import { Hono, Context } from "hono";
import NoteService from "./noteService";
import Note from "./note";

const cont = new Hono();
const service = new NoteService();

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
    const { title, body } = await c.req.json();

    const noteObj = new Note(title, body);

    await service.create(noteObj);

    return c.json({ user: noteObj }, 201);
})

cont.put("/:id", async (c: Context) => {
    const id = c.req.param("id");
    const {title, body} = await c.req.json();

    const noteObj = new Note(title, body);

    await service.update(noteObj, Number(id));

    return c.status(204);
})

cont.delete("/:id", async (c: Context) => {
    const id = c.req.param("id");

    await service.delete(Number(id));

    return c.status(204);
})

export default cont;
