// rooms/GameRoom.ts
import { Room, Client } from "colyseus";
import { GameState } from "../schemas/GameState";
import { Player } from "../schemas/Player";
import { PlayCommand } from "../commands/PlayCommand";
export class GameRoom extends Room {

  
  // ==========================================
  // LIFECYCLE METHODS
  // ==========================================
  
  onCreate(options: any) {
  this.setState(new GameState()); 
  const state = this.state as GameState;

  state.roomCode = options.roomCode || this.generateRoomCode();
  state.targetScore = options.targetScore || 21;
  // Remove the rest — they already have defaults in the schema!


  this.onMessage("play_card", (client, data) => {
    try {
      new PlayCommand(state, client, data).execute();
      if(state.isGameFinished){
        this.broadcast("game_ended" , {winnerId : state.currentPlayerId})
      }
    } catch(error) {
      client.send("error", { message: error.message });
    }
  });
  
  this.onMessage("startGame", (client, message) => {
  // Optional: only allow the host to start
  if (client.sessionId !== this.state.hostId) return;
  
  this.state.status = "PLAYING";
});

  this.onMessage("start_tournament", (client, data) => {
  const state = this.state as GameState;
  // Optional: only allow the host (first player) to start
  const players = Array.from(state.players.values());
  if (players[0]?.sessionId !== client.sessionId) {
    client.send("error", { message: "Only the host can start the tournament" });
    return;
  }

  state.playerCount = data.playerCount;
  state.status = "TOURNAMENT_SETUP";
  
  this.broadcast("tournament_started", { playerCount: data.playerCount });
});

}
  
  onJoin(client: Client, options: any) {
    const state = this.state as GameState;
    console.log(`${client.sessionId} joined room ${state.roomCode}`);
    
    // Create new player
    const player = new Player();
    player.username = options.username || `Player${this.clients.length}`;
    player.avatar = options.avatar || "default";
    player.sessionId = client.sessionId;
    player.isConnected = true;
    // player.points = 0;
    player.timeLeft = 30;
    
    // Add player to state
    state.players.set(client.sessionId, player);
    
    // Send welcome message to the player
    client.send("joined", { 
      sessionId: client.sessionId,
      roomCode: state.roomCode 
    });
    
    // Notify other players
    this.broadcast("player_joined", { 
      username: player.username,
      playerCount: this.clients.length
    }, { except: client });
    
    // Start game when 2 players have joined
    if (this.clients.length === 2) {
      state.status = "PLAYING";
      this.startGame();
    }
  }
  
  onLeave(client: Client) {
    const state = this.state as GameState;
    console.log(`${client.sessionId} left room ${state.roomCode}`);
    const player = state.players.get(client.sessionId);
    
    if (!player) return;
    
    // Mark player as disconnected
    player.isConnected = false;
    
    // If game is in progress, handle forfeit
    if (state.status === "PLAYING" && !state.isGameFinished) {
      // Find the opponent
      const opponentId = Array.from(state.players.keys())
        .find(id => id !== client.sessionId);
      
      if (opponentId) {
        // Opponent wins by forfeit
        state.winnerId = opponentId;
        state.isGameFinished = true;
        state.status = "FINISHED";
        
        this.broadcast("player_forfeited", {
          forfeitedPlayer: player.username,
          winnerId: opponentId
        });
      }
    }
    
    // If game hasn't started and player leaves, close the room
    if (state.status === "WAITING") {
      this.broadcast("player_left", { username: player.username });
      
      // If no players left, room will auto-dispose
      if (this.clients.length === 0) {
        this.disconnect();
      }
    }
  }
  
  onDispose() {
     const state = this.state as GameState;
    console.log(`Room ${state.roomCode} disposed`);
    // Cleanup logic here if needed (clear intervals, etc.)
  }
  
  // ==========================================
  // HELPER METHODS
  // ==========================================
  
  generateRoomCode(): string {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  }
  
  startGame() {
    // TODO: Implement in next step
    console.log("Game starting...");
  }
  
  handlePlayCard(client: Client, data: any) {
    // TODO: Implement command logic
  }
  
  handleDrawCard(client: Client) {
    // TODO: Implement command logic
  }
  
  handlePassTurn(client: Client) {
    // TODO: Implement command logic
  }
}