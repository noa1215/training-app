import { request } from "./request";

export const getContacts = () => request("/chat/contacts");

export const getConversation = (userId, { limit = 50 } = {}) =>
  request(`/chat/${userId}?limit=${limit}`);