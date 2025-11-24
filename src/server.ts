import { Hono } from "hono";
import { logger } from "hono/logger";
import { jwt } from "hono/jwt";
import * as userController from "./users/userController";
import * as noteController from "./notes/noteController";
import * as authController from "./auth/authController";
import { AuthError, DomainError } from "./utils/errors";

const app = new Hono().basePath("/api");

app.use(logger());

app.onError((err, c) => {
    if (err instanceof DomainError) {
        return c.json({ message: err.message }, 400);
    }

    if (err instanceof AuthError) {
        return c.json({ message: err.message }, 401);
    }

    return c.json({ message: "internal server error" }, 500);
})

app.use("/notes", jwt({
    secret: process.env.JWT!
}))

app.route("/users", userController.default);
app.route("/notes", noteController.default);
app.route("/auth", authController.default);

export default app;
