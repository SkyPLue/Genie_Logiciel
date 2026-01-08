import { ACCOUNT_LIST } from "./database.mjs";
import { queryDatabase } from "./queryDatabase.mjs";
import { cache } from "./cache.mjs";

export const accountQueryDAO = {
    retrieveAccount(id) {
        return cache.accountCache[id];
      },
    retrieveAccountList() {
        return queryDatabase.accountSummaryList;
      },
    
    insertAccountCache(id, name) {
        cache.accountCache[id] = name;
        },
    
    saveAccountCache(id, name) {
        cache.accountCache[id] = name;
        },

};
