import { randomUUID } from "node:crypto";

export class Event {
    constructor(type, accountId, payload, CreationDate) {
        this.type = type;
        this.accountId = accountId ?? randomUUID();
        this.payload = payload;
        this.CreationDate = CreationDate ?? new Date();
    }
}