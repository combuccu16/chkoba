import { Client, Room } from "colyseus";
import { GameRoom } from "../rooms/GameRoom";
import { GameState } from "../schemas/GameState";
import {intializeDeck} from "../game-logic/deck";
import {addChkobaPointsIfValid, calculateRoundScore} from "../game-logic/score"
import { ArraySchema } from "@colyseus/schema";
export class PlayCommand{
    constructor(
        private room : GameState , 
        private client : Client , 
        private data : any , 
        private legalCards =  intializeDeck() 
    ){}
    
    execute(){
        // we first need to check that the current player is valid 
        if(this.client.sessionId != this.room.currentPlayerId){
            throw new Error("this is not your turn") ; 
        }

        // check for the data we got from the frontend wether it meets the backend expectation or not 
        if(typeof this.data != "object" || this.data == null){
            throw new Error("Invalid Data") ;
        }
        if(!('captured' in this.data && 'placed' in this.data)){
            throw new Error("Invalid Data");
        }
        if(!(typeof this.data.captured == "object" && typeof this.data.placed == "string" )){
            throw new Error("Invalid Data"); 
        }
        for(const card of this.data.captured){
            if(!this.legalCards.includes(card)){
                throw new Error("Invalid Card");
            }
        }
        if(!(this.data.placed in this.legalCards)){
            throw new Error("Invalid Card"); 
        }
        
        // check if he has the card he played and check if the placed he captured something found on the table cards
        let tableCards  = this.room.tableCards;
        let player = this.room.players.get(this.room.currentPlayerId);
        if(!(player.hand.includes(this.data.placed))){
            throw new Error("you dont have this card in hand");
        }
        for(const card of this.data.captured){
            if(!(tableCards.includes(card))){
                throw new Error("Card Not Found In The Deck");
            }
        }

        // if(!checkIfValidMove(this.data.captured , this.data.placed)){
        //     throw new Error("You Cant Play This Move");
        // }

        const index = player.hand.indexOf(this.data.placed);
        player.hand.splice(index, 1);

        for(const card of this.data.captured){
            const index = tableCards.indexOf(card);
            tableCards.splice(index, 1);
        }

        for(const card of this.data.captured){
            player.capturedCards
        }
        let tableCardsString = Array.from(tableCards);
        
        // adding captures to the player captured cards
        for(const card of this.data.captured){
            
            player.capturedCards.push(card);
        }
        player.capturedCards.push(this.data.placed);
        
        // calculating the score
        let playerCapturedCards = Array.from(player.capturedCards);
        const roundPoints = calculateRoundScore(playerCapturedCards , this.room.deck.length == 0 );
        player.Roundpoints = roundPoints ; 
        const chkobaPoints = addChkobaPointsIfValid(tableCardsString)
        player.totalPoints += chkobaPoints;

        // check if we finish the whole game 
        if(player.totalPoints + roundPoints >= this.room.targetScore){
            // finish the whole game 
            this.room.isGameFinished = true ; 
            // todo
        }

        // check if the jarya is over  3 cards in hand become 0 
        let isJaryaFinished = true ; 
        this.room.players.forEach((player, sessionId) => {
            if(!(player.hand.length === 0)){
                isJaryaFinished = false ; 
            }
        });



        let isRoundFinished = this.room.deck.length === 0 && isJaryaFinished ;
        if(isRoundFinished){
            this.room.isRoundFinished = false ; 
            this.room.isJaryaFinished = false ; 
            this.room.players.forEach((player, sessionId) => {
                player.totalPoints += player.Roundpoints ; 
                player.capturedCards = new ArraySchema<string>()
                this.room.deck = new ArraySchema<string>(...intializeDeck()); 
        });



        }else{
            if(isJaryaFinished){
                this.room.isJaryaFinished = false ; 
                let indx = this.room.deck.length -1  ;
                this.room.players.forEach((player, sessionId) => {
                    for(let i = 0 ; i < 3 ; i++){
                        player.hand.push(this.room.deck[indx]);
                        this.room.deck.splice(indx , 1);
                        indx -= 1 ; 
                    }
                });
            }
        }
        

        

        
    }

}