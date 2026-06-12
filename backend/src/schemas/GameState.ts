import { Schema, type, MapSchema, ArraySchema } from "@colyseus/schema";
import { Player } from "./Player";

export class GameState extends Schema {
  @type("string") roomCode: string = "";        // ✅
  @type("string") status: string = "WAITING";
  @type({ map: Player }) players = new MapSchema<Player>();
  @type("string") currentPlayerId: string = ""; // ✅
  @type(["string"]) deck = new ArraySchema<string>();
  @type(["string"]) tableCards = new ArraySchema<string>();
  @type("boolean") isJaryaFinished: boolean = false;
  @type("boolean") isRoundFinished: boolean = false;
  @type("boolean") isGameFinished: boolean = false;
  @type("string") winnerId: string = "";        // ✅
  @type("number") targetScore: number = 21;
  @type("number") playerCount: number = 0; 
  @type("number") maxPlayers: number = 0; 
  @type("number") turnStartTime: number = 0;
}