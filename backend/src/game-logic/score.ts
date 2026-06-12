
export function calculateRoundScore(capturedDeck : String[] , isJaryaFinished : boolean) : number {
    let ans = 0  ;
    if (capturedDeck.includes('7_dinari')){
        ans += 1 ; 
    }
    if(capturedDeck.length > 20){
        ans += 1 
    }
    const sevens = capturedDeck.filter(card => card.startsWith('7_'))
    if(sevens.length > 2){
        ans += 1 ; 
    }
    const dinari = capturedDeck.filter(card => card.endsWith('dinari')); 
    if(dinari.length > 5){
        ans += 1 
    }

    if(isJaryaFinished){
        if(sevens.length == 2){
            const sixs  = capturedDeck.filter(card => card.startsWith('7_')) ;  
            if(sixs.length > 2){
                ans += 1 
            }
        }
    }
    return ans ;
}


export function addChkobaPointsIfValid(tableCards : String[]) : number {
    if(tableCards.length == 0)  return 1 ; 
    return 0 ;  
}