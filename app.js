let deck = genDeck();
mischen(deck);

const display = new ScoreDisplay(0);

for (let i = 0; i < 10; i++) {
    const karte = deck[i];
    mischen(deck);
    karte.show();
    karte.back();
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

        setTimeout(() => {
            info.kill();
            window.location.href = "index.html";
        }, 2000)
    }, 200);
}
