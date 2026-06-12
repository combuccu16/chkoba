export  function intializeDeck(): string[] {
    
    return [
        '1_dinari' , '1_khanfoos' , '1_theben' , '1_pic' , 
        '2_dinari', '2_khanfoos', '2_theben', '2_pic',
        '3_dinari', '3_khanfoos', '3_theben', '3_pic',
        '4_dinari', '4_khanfoos', '4_theben', '4_pic',
        '5_dinari', '5_khanfoos', '5_theben', '5_pic',
        '6_dinari', '6_khanfoos', '6_theben', '6_pic',
        '7_dinari', '7_khanfoos', '7_theben', '7_pic',
        '8_dinari', '8_khanfoos', '8_theben', '8_pic',
        '9_dinari', '9_khanfoos', '9_theben', '9_pic',
        '10_dinari', '10_khanfoos', '10_theben', '10_pic',
    ]
}


export  function shuffleDeck() : string[]{
    let array = intializeDeck(); 
    let currentIndex = array.length;
    let randomIndex: number;

    // While there remain elements to shuffle...
    while (currentIndex !== 0) {
        // Pick a remaining element...
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        // And swap it with the current element.
        [array[currentIndex], array[randomIndex]] = [
            array[randomIndex], array[currentIndex]];
    }

    return array;
}