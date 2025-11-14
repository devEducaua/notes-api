import { DomainError } from "../utils/errors";

export default class User {
    private name: string;
    private email: string;
    private password: string;

    constructor(name: string, email: string, password: string) {
        this.setName(name);
        this.setEmail(email);
        this.setPassword(password);

        this.name = name;
        this.email = email;
        this.password = password;
    }

    setName(name: string) {
        this.notNull(name, "name")
        if (name.length >= 100) throw new DomainError("name cannot be to long");

        this.name = name;
    }

    setEmail(email: string) {
        this.notNull(email, "email")
        if (!email.includes("@")) throw new DomainError("invalid email");

        this.email = email;
    }

    setPassword(password: string) {
        this.notNull(password, "password");
        this.password = password;
    }

    private notNull(value: string, type: string) {
        if (value.trim() == "") throw new DomainError(`${type} cannot be empty`);
    }

    public deconstruct() {
        return {
            name: this.name,
            email: this.email,
            password: this.password
        }
    }
}
