import * as Colyseus from "colyseus.js";

const client = new Colyseus.Client("ws://localhost:3000");

export const createRoom = async (username: string) => {
  return await client.create("game_room", { username });
};

export const joinRoom = async (roomCode: string, username: string) => {
  return await client.joinById(roomCode, { username });
};

export const playCard = (room: any, cardId: string, captured: string[]) => {
  room.send("play_card", { cardId, captured });
};