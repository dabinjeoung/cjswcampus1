import { createIdSetStore } from "./idSetStore";

/** userIds the current user has started a 1:1 chat with (drives dm-<id> rooms showing in the chat list) */
export const dmContactsStore = createIdSetStore("chat:dm-contacts");

/** roomIds (group or dm-<userId>) the user has left, hidden from the chat list */
export const leftRoomsStore = createIdSetStore("chat:left-rooms");
