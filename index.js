function rollDice(){

    const numDice = document.getElementById("numDice").value;
    const diceResult = document.getElementById("diceResult");
    const diceImgs = document.getElementById("diceImgs");
    const values = [];
    const imgs = [];

    for(let i = 0; i < numDice; i++){
        let result = Math.floor(Math.random() * 6) + 1;
        values.push(result);
        imgs.push(`<img src="dice_imgs/d${result}.png" alt = "Dice ${result}, ">`);
    }

    diceResult.textContent = `Dice: ${values.join(', ')}`;
    diceImgs.innerHTML = imgs.join('');

}

