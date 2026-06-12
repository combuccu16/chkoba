import { Client } from "colyseus.js";

const client = new Client("ws://localhost:3001");

/**
 * CREATE ROOM
 */
// ✅ CREATE ROOM
export const createRoom = async (options) => {
  try {
    const room = await client.create("game_room", options);
    console.log("WS connected, session:", room.sessionId);
    return room;
  } catch (err) {
    console.error("CREATE ROOM FAILED:", err); // will tell you exactly why
    throw err;
  }
};

// ✅ JOIN ROOM
export const joinRoomByCode =  (roomId, options) => {
  return client.join("game_room", { ...options, roomId });
};

// services/playerService.js

export const getSortedPlayers = (playersMap, localSessionId) => {
  if (!playersMap) return [];

  // Convert the Colyseus MapSchema to a standard array
  const playersArray = Array.from(playersMap.values());

  return playersArray.map((player) => ({
    name: player.username,
    avatar: player.avatar,
    isYou: player.sessionId === localSessionId,
    isConnected: player.isConnected,
    seed: 1, // You can calculate seeding logic here later
  }));
};
/**
 * OPTIONAL: JOIN OR CREATE (BEST FOR LOBBIES)
 */
export const joinOrCreateRoom = async (payload) => {
  try {
    const room = await client.joinOrCreate("game_room", payload);
    return room;
  } catch (err) {
    console.error("JOIN OR CREATE ERROR:", err);
    throw err;
  }
};

export const isGameReady = (room) => {
  if (!room) return false;
  console.log(room.playerCount);
  console.log(room.maxPlayers);
  return room.playerCount === room.maxPlayers;
};

