import { DomainError } from "../utils/errors";

export default class Note {
    private title: string;
    private body: string;
    private date: string;

    constructor(title: string, body: string) {
        this.title = title;
        this.body = body;
        this.updateDate();
    }

    setTitle(title: string) {
        this.notNull(title, "title")
        if (title.length >= 100) throw new DomainError("title cannot be to long");

        this.title = title;
    }

    setBody(body: string) {
        this.notNull(body, "body")
        this.body = body;
    }

    updateDate() {
        const d = new Date();
        const day = String(d.getDate()).padStart(2, "0");
        const month = String(d.getMonth() + 1).padStart(2, "0");

        this.date = `${day}-${month}-${d.getFullYear()}`
    }

    private notNull(value: string, type: string) {
        if (value.trim() == "") throw new DomainError(`${type} cannot be empty`);
    }

    public deconstruct() {
        return {
            title: this.title,
            body: this.body,
            date: this.date
        }
    }

}
