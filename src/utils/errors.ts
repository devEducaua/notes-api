
export class DomainError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "DomainError";
    }
}

export class AuthError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "DomainError";
    }
}
