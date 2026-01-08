import { randomUUID } from "node:crypto";

export class Event {
    constructor(name, accountId, payload, CreationDate) {
        this.name = name;
        this.accountId = accountId ?? randomUUID();
        this.payload = payload;
        this.CreationDate = CreationDate ?? new Date();
    }
}