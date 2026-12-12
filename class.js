
class Karte {
    constructor(wert, farbe) {
        this.wert = wert;
        this.farbe = farbe;
        this.farbenValue = ["heart", "diamond", "spade", "club"];
        this.symbole = ["♥", "♦", "♠", "♣"];
        this.aufgedeckt = false;
    }

    getPunkte() {
        switch(this.wert) {
            case 1:
                return 11;
            case 11:
            case 12:
            case 13:
                return 10;
            default: return this.wert;
        }
    }
    
    getWert() {
        switch(this.wert) {
            case 11:
                return "B";
            case 12:
                return "D";
            case 13:
                return "K";
            case 1:
                return "A";

            default:
                return this.wert;
        }
    }
    istBild() {
        return this.wert > 10 && this.wert < 14;
    }    
    show() {
        this.aufgedeckt = true;
        if (!this.element) {
            this.element = document.createElement('div');
            this.element.classList.add("card");
            this.element.classList.add("card-" + this.farbenValue[this.farbe]);
            this.element.innerHTML= `<div class="card-value">${this.getWert()}</div>
            <div class="card-symbol">${this.symbole[this.farbe]}</div>
            <div class="card-bottom">${this.getWert()}</div>`;
            document.body.appendChild(this.element);
            this.element.addEventListener("click", () => {
                if (!this.aufgedeckt) {
                    this.show();
                    addScore(this.getPunkte());
                }
            })
        }
        else {
            this.element.className = "";
            this.element.classList.add("card");
            this.element.classList.add("card-" + this.farbenValue[this.farbe]);
            this.element.innerHTML= `<div class="card-value">${this.getWert()}</div>
            <div class="card-symbol">${this.symbole[this.farbe]}</div>
            <div class="card-bottom">${this.getWert()}</div>`;
        }
    }
    back() {
        this.aufgedeckt = false;
        this.element.classList.add("card-back");
        this.element.innerHTML= `<div class="card-symbol">${this.symbole[2]}</div>`;
    }
    kill() {
        this.element.remove();
    }
}

class Info {
    constructor(title, score) {
        this.title = title;
        this.score = score;
        this.#create();
    }

    #create() {
        this.element = document.createElement('div');
        this.element.className = "info-alert";
        this.element.innerHTML = `<h1 class="title-alert">${this.title}<h1>
                                  <p class="score-alert">${this.score}</p>`;

        document.body.appendChild(this.element);
                                
    }
    kill() {
        this.element.remove();
    }
}

class ScoreDisplay {
    constructor(score) {
        this.score = score;
        this.#create();
    }
    #create() {
        this.element = document.createElement('div');
        this.element.className = "score-display";
        this.element.innerText = this.score;

        document.body.appendChild(this.element);
    }
    show() {
        this.element.innerText = this.score;
    }
}

function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function genDeck() {
    let deck = [];
    for (let wert = 1; wert <= 13; wert++) {
        for (let farbe = 0; farbe <= 3; farbe++) {
            const temp = new Karte(wert, farbe);
            deck.push(temp);
        }
    }
    return deck;
}

function tauschen(array, a, b) {
    const temp = array[a];
    array[a] = array[b];
    array[b] = temp;
    return array; 
}


function mischen(array) {
    const max = 51;
    for (let i = 0; i < 200; i++) {
        const a = random(0, max);
        const b = random(0, max);
        array = tauschen(array, a, b);
    }
    return array;
}

function ziehen(array) {
    const oben = array[0];
    return oben;
}