// src/index.ts
import { Server } from "colyseus";
import { GameRoom } from "./rooms/GameRoom";

const gameServer = new Server();
gameServer.define("game_room", GameRoom)
  .filterBy(['roomCode']);
gameServer.define("game_room", GameRoom);

gameServer.listen(3001).then(() => {
  console.log("Server running on port 3001");
});