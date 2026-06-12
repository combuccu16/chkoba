import { Schema, type, ArraySchema } from "@colyseus/schema";

export class Player extends Schema {
  @type("string") sessionId: string = "";  // ✅
  @type("string") id: string = "";         // ✅
  @type("string") username: string = "";
  @type("string") avatar: string = "";
  @type(["string"]) hand = new ArraySchema<string>();
  @type(["string"]) capturedCards = new ArraySchema<string>();
  @type("number") totalPoints: number = 0;
  @type("number") Roundpoints: number = 0;
  @type("number") timeLeft: number = 30;
  @type("boolean") isConnected: boolean = true;
}