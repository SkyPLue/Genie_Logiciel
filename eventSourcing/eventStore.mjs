import { Event } from './event.mjs';

export const eventStore = {
    eventList: []
};

export const eventSourcing = {
    addEvent(event) {
        eventStore.eventList.push(event);
    },
    getEvents() {
        return eventStore.eventList;
    },
    getEventsByAccountId(accountId) {
        return eventStore.eventList.filter(event => event.accountId === accountId);
    }
};