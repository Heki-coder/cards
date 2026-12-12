let deck = genDeck();
deck = mischen(deck);
const display = new ScoreDisplay(0);
const onTable = 8;

for (let i = 0; i < onTable; i++) {
    deck[i].show();
    deck[i].back();
    console.log("Karten im Deck:", deck.length);
    console.log("Karten im HTML:", document.querySelectorAll(".card").length);
}

function addScore(score) {
    display.score += score;
    display.show();
    setTimeout(() => {
        let info;
        if (display.score == 17) {
            info = new Info("Gewonnen", display.score);
        }
        else if (display.score > 17) {
            info = new Info("Verloren", display.score);
        }
        if (display.score >= 17) {
            for (let i = 0; i < onTable; i++) {
                deck[i].kill();
            }
        }
        setTimeout(() => {
            info.kill();
            window.location.href = "index.html";
        }, 2000)
    }, 200);
}
