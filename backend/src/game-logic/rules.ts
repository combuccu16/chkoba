import { ArraySchema } from "@colyseus/schema";

function checkIfValidMove(selectedCards : ArraySchema<string> , placedCard : String) : boolean {
    let sum = 0 ; 
    for(const card of selectedCards){
        sum += Number(card[0]) ; 
    }
    return sum == Number(placedCard[0])
}